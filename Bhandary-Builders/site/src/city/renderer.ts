import { clock, frameLoop, surface, type Gpu, type Surface } from "vgpu";
import { orbitRig, smoothRig, type OrbitRig } from "vgpu/scene";

import { createCity, type City } from "./city";
import { installOrbitInput, type OrbitInput, type TapEvent } from "./orbit-input";
import { PickQueue, pickRadius, type PickRequest } from "./picking";
import { createPipeline, HOME_VIEW, type CityPipeline } from "./pipeline";

export interface HoverInfo {
  /** Landmark rank, or -1 for an ordinary building. */
  readonly landmark: number;
  readonly clientX: number;
  readonly clientY: number;
}
interface RendererOptions {
  readonly canvas: HTMLCanvasElement;
  readonly container?: HTMLElement;
  /** Called with the building under the pointer (null when none). */
  readonly onHover?: (info: HoverInfo | null) => void;
  /** Called when a landmark is clicked or tapped. */
  readonly onSelect?: (landmark: number) => void;
  /** Called once the GPU city is running, or with the error when WebGPU is unavailable. */
  readonly onStatus?: (status: "ready" | "unsupported") => void;
}


const IDLE_ORBIT_SPEED = 0.045;
const CAMERA_TIME_CONSTANT = 0.12;
// The home view fits the board at this visible aspect; narrower views dolly out, up to MAX_FIT.
const FIT_ASPECT = 1.28;
const MAX_FIT = 2.4;

export function createRenderer({
  canvas,
  container = canvas.parentElement ?? undefined,
  onHover,
  onSelect,
  onStatus,
}: RendererOptions) {
  let disposed = false;
  let failed = false;
  let gpu: Gpu | undefined;
  let output: Surface | undefined;
  let city: City | undefined;
  let pipeline: CityPipeline | undefined;
  let input: OrbitInput | undefined;
  const modes = new Map<number, { mode: "tap" | "hover"; clientX: number; clientY: number }>();
  let lastHover = 0;
  let loop: { stop(): void } | undefined;
  let unsubscribeResize: (() => void) | undefined;
  const picks = new PickQueue();
  const goal: OrbitRig = orbitRig(HOME_VIEW);
  const current: OrbitRig = orbitRig(HOME_VIEW);
  const motion = typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : undefined;
  let reducedMotion = motion?.matches ?? false;
  const onMotionChange = (event: MediaQueryListEvent) => {
    reducedMotion = event.matches;
  };
  // The idle orbit pauses while a pointer is anywhere over the demo, lil-gui panel included.
  const hoverTarget: HTMLElement = container ?? canvas;
  let hovered = false;
  const onPointerEnter = () => {
    hovered = true;
  };
  const onPointerLeave = () => {
    hovered = false;
  };

  function dispose(): void {
    if (disposed) return;
    disposed = true;
    runCleanups([
      () => picks.dispose(),
      () => loop?.stop(),
      () => unsubscribeResize?.(),
      () => motion?.removeEventListener("change", onMotionChange),
      () => hoverTarget.removeEventListener("pointerenter", onPointerEnter),
      () => hoverTarget.removeEventListener("pointerleave", onPointerLeave),
      () => input?.dispose(),
      () => canvas.removeEventListener("pointermove", onMove),
      () => canvas.removeEventListener("pointerleave", onLeave),
      () => gpu?.dispose(),
    ]);
  }

  function fail(error: unknown): never {
    failed = true;
    try {
      dispose();
    } catch {
      // Teardown must not replace the render, resize, readback, or initialization error.
    }
    throw error;
  }

  function guard<T>(action: () => T): T {
    try {
      return action();
    } catch (error) {
      return fail(error);
    }
  }

  function pixelRatio(): number {
    return output ? output.size[1] / Math.max(1, canvas.clientHeight) : 1;
  }

  function resize(): void {
    guard(() => {
      if (!output || !pipeline) return;
      pipeline.resize(output.size, pixelRatio());
    });
  }

  function onMove(event: PointerEvent): void {
    if (event.pointerType === "touch" || !output || !city || input?.dragging) return;
    const now = performance.now();
    if (now - lastHover < 70) return;
    lastHover = now;
    request(event, "hover");
  }
  function onLeave(): void {
    onHover?.(null);
  }
  function tap(event: TapEvent): void {
    request(event, "tap");
  }
  function request(event: TapEvent | PointerEvent, mode: "tap" | "hover"): void {
    if (!output || !city) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const point = {
      x: ((event.clientX - rect.left) * output.size[0]) / rect.width,
      y: ((event.clientY - rect.top) * output.size[1]) / rect.height,
    };
    const token = picks.request(point, pickRadius(event.pointerType, pixelRatio()), city.generation);
    modes.set(token, { mode, clientX: event.clientX, clientY: event.clientY });
    if (modes.size > 8) modes.delete(modes.keys().next().value!);
  }

  // The pick target is read once, after the frame that rendered it completed on the GPU.
  function readPick(done: Promise<void>, request: PickRequest): void {
    done
      .then(() => (disposed ? undefined : pipeline!.readPick()))
      .then(
        (bytes) => {
          if (!bytes || disposed || !city) return;
          const code = picks.finish(request, bytes, city.generation);
          const info = modes.get(request.token);
          modes.delete(request.token);
          if (code === undefined || !info) return;
          const building = city.building(code);
          const landmark = building ? (city.landmarks.get(building.id) ?? -1) : -1;
          if (info.mode === "hover") {
            canvas.style.cursor = landmark >= 0 ? "pointer" : "grab";
            onHover?.(building ? { landmark, clientX: info.clientX, clientY: info.clientY } : null);
          } else if (landmark >= 0) onSelect?.(landmark);
        },
        (error: unknown) => {
          picks.abandon(request);
          if (disposed) return;
          queueMicrotask(() => fail(error));
        }
      );
  }

  const initialize = async () => {
    const { init } = await import("vgpu");
    if (disposed) return;
    if (!("gpu" in navigator)) {
      onStatus?.("unsupported");
      return;
    }
    const nextGpu = await init().catch(() => undefined);
    if (!nextGpu) {
      onStatus?.("unsupported");
      return;
    }
    if (disposed) {
      nextGpu.dispose();
      return;
    }

    gpu = nextGpu;
    output = surface(gpu, canvas, { dpr: [1, 2] });
    city = createCity();
    pipeline = createPipeline(gpu, city, output.size);
    input = installOrbitInput(canvas, goal, { onTap: (event) => guard(() => tap(event)) });
    motion?.addEventListener("change", onMotionChange);
    hoverTarget.addEventListener("pointerenter", onPointerEnter);
    hoverTarget.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    const settings = { autoOrbit: true };
    onStatus?.("ready");
    unsubscribeResize = output.onResize(resize);

    const ticks = clock(gpu);
    const framed: OrbitRig = orbitRig(HOME_VIEW);
    const shown = { shift: 0, fit: 1 };
    let firstFrame = true;
    loop = frameLoop(gpu, (currentFrame) => {
      guard(() => {
        if (disposed || !output || !pipeline || !city || !input) return;
        const dt = Math.min(ticks.deltaTime, 0.1);
        if (settings.autoOrbit && !reducedMotion && !hovered && !input.engaged) {
          goal.yaw += dt * IDLE_ORBIT_SPEED;
        }
        smoothRig(current, goal, dt, { timeConstant: reducedMotion ? 0 : CAMERA_TIME_CONSTANT });
        // The open panel covers the right edge of landscape frames: frame the city in what is left.
        const covered = 0;
        const wanted = framing(canvas.clientWidth, canvas.clientHeight, covered);
        const blend = firstFrame || reducedMotion ? 1 : 1 - Math.exp(-dt / CAMERA_TIME_CONSTANT);
        firstFrame = false;
        shown.shift += (wanted.shift - shown.shift) * blend;
        shown.fit += (wanted.fit - shown.fit) * blend;
        framed.target.set(current.target);
        framed.pan.set(current.pan);
        framed.yaw = current.yaw;
        framed.pitch = current.pitch;
        framed.distance = current.distance * shown.fit;
        pipeline.updateCamera(framed, shown.shift);
        const request = picks.begin();
        pipeline.render(currentFrame, output, { pick: request });
        if (request) readPick(currentFrame.done, request);
      });
    });
  };

  const ready = initialize().catch((error: unknown) => {
    if (disposed && !failed) return;
    fail(error);
  });

  return { ready, dispose };
}

/**
 * Lens shift (NDC) and distance factor that keep the whole board inside the uncovered part of a
 * `width`×`height` CSS-px canvas whose right `covered` pixels sit under the panel.
 */
export function framing(width: number, height: number, covered: number): { shift: number; fit: number } {
  const visible = Math.max(1, width - covered);
  return {
    shift: width > 0 ? -covered / width : 0,
    fit: Math.min(MAX_FIT, Math.max(1, (FIT_ASPECT * Math.max(1, height)) / visible)),
  };
}

function runCleanups(cleanups: readonly (() => void)[]): void {
  const errors: unknown[] = [];
  for (const cleanup of cleanups) {
    try {
      cleanup();
    } catch (error) {
      errors.push(error);
    }
  }
  if (errors.length) throw errors[0];
}
