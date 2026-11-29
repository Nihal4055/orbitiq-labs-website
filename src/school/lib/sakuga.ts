/**
 * Sakuga VFX loader.
 *
 * The components are plain scripts in public/sakuga-vfx/ (installed with
 * `npx shadcn add finktheartist/sakuga-vfx/<name>`). They must be loaded with a
 * classic script tag, not imported as modules, and never edited. Each file
 * carries the shared core; the first loaded sets window.SakugaFX.
 */
export type SakugaName =
  | "button"
  | "checkbox"
  | "tabs"
  | "toast"
  | "tooltip"
  | "input"
  | "progress"
  | "rating"
  | "radio"
  | "slider"
  | "toggle";
/** Loaded on every school page. The toggle (~500 KB) loads only where used. */
export const SAKUGA: readonly SakugaName[] = [
  "button",
  "checkbox",
  "tabs",
  "toast",
  "tooltip",
  "input",
  "progress",
  "rating",
  "radio",
  "slider",
];

const loading = new Map<string, Promise<void>>();

export function loadSakuga(names: readonly SakugaName[] = SAKUGA): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  return Promise.all(
    names.map((n) => {
      const existing = loading.get(n);
      if (existing) return existing;
      const p = new Promise<void>((resolve) => {
        if (customElements.get(`sakuga-${n}`)) return resolve();
        const s = document.createElement("script");
        s.src = `/sakuga-vfx/${n}.js`;
        s.async = true;
        s.dataset.sakuga = n;
        s.onload = () => resolve();
        s.onerror = () => resolve(); // controls keep working as plain fallbacks
        document.head.appendChild(s);
      });
      loading.set(n, p);
      return p;
    }),
  ).then(() => undefined);
}

/** Show a Sakuga toast (falls back to nothing if the element is missing). */
export function sakugaToast(message: string) {
  const el = document.getElementById("sc-toast") as
    (HTMLElement & { show?: (m: string) => void }) | null;
  el?.show?.(message);
}
