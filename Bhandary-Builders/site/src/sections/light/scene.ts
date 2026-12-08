/**
 * 3D apartment for Light Study: real-time Three.js scene with sun shadows.
 * The apartment sits in a minimal world with a backdrop. The sun is a directional light
 * positioned by azimuth and altitude. Each room casts and receives shadows.
 */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export interface Room3D {
  id: string;
  name: string;
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  color: string;
}

const ROOMS_3D: Room3D[] = [
  { id: "liv", name: "Living", x: -2, y: 0, z: -1, w: 5.2, d: 4, h: 2.8, color: "#e8dcc6" },
  { id: "kit", name: "Kitchen", x: 2.2, y: 0, z: -2.4, w: 2.8, d: 2.6, h: 2.8, color: "#d4c5a8" },
  { id: "din", name: "Dining", x: 2.2, y: 0, z: 0.2, w: 2.8, d: 2.2, h: 2.8, color: "#e0d4b8" },
  { id: "b1", name: "Bedroom 1", x: 4.8, y: 0, z: -2.4, w: 2.8, d: 3.4, h: 2.8, color: "#d8c8ac" },
  { id: "b2", name: "Bedroom 2", x: 4.8, y: 0, z: 1.6, w: 2.8, d: 3.4, h: 2.8, color: "#d2c0a2" },
  { id: "b3", name: "Bedroom 3", x: -2, y: 0, z: 3, w: 4, d: 2.8, h: 2.8, color: "#dcd0b4" },
  { id: "bal", name: "Balcony", x: -4.6, y: 0, z: -0.6, w: 0.8, d: 3.2, h: 2.8, color: "#c8b89a" },
];

export interface SceneConfig {
  canvas: HTMLCanvasElement;
  onRoomHover?: (id: string | null) => void;
}

export function createLightScene(cfg: SceneConfig) {
  const { canvas } = cfg;
  let frame = 0;
  let disposed = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x9fcbe9);
  scene.fog = new THREE.Fog(0x9fcbe9, 20, 50);

  const cam = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  cam.position.set(12, 10, 12);
  cam.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const controls = new OrbitControls(cam, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.maxPolarAngle = Math.PI / 2.2;
  controls.minDistance = 8;
  controls.maxDistance = 30;
  controls.target.set(0, 0, 0);

  // ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(80, 80),
    new THREE.ShadowMaterial({ opacity: 0.25 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // apartment rooms
  const roomMeshes = new Map<string, THREE.Mesh>();
  const roomMats = new Map<string, THREE.MeshStandardMaterial>();
  for (const r of ROOMS_3D) {
    const mat = new THREE.MeshStandardMaterial({ color: r.color, roughness: 0.8, metalness: 0.1 });
    roomMats.set(r.id, mat);
    const box = new THREE.Mesh(new THREE.BoxGeometry(r.w, r.h, r.d), mat);
    box.position.set(r.x, r.y + r.h / 2, r.z);
    box.castShadow = true;
    box.receiveShadow = true;
    box.userData = { roomId: r.id };
    roomMeshes.set(r.id, box);
    scene.add(box);
  }

  // ambient
  const ambient = new THREE.AmbientLight(0xffffff, 0.35);
  scene.add(ambient);

  // sun (directional light)
  const sun = new THREE.DirectionalLight(0xfff1cf, 1.8);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 2048;
  sun.shadow.mapSize.height = 2048;
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 60;
  sun.shadow.camera.left = -15;
  sun.shadow.camera.right = 15;
  sun.shadow.camera.top = 15;
  sun.shadow.camera.bottom = -15;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  scene.add(sun.target);

  // backdrop arc
  const backdrop = new THREE.Mesh(
    new THREE.CylinderGeometry(25, 25, 10, 32, 1, true, 0, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xa9d4cd, side: THREE.BackSide, roughness: 0.9 })
  );
  backdrop.position.set(0, 5, -10);
  scene.add(backdrop);

  // raycaster for hover
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2(-999, -999);
  let hoverRoom: string | null = null;

  const onMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  };
  canvas.addEventListener("pointermove", onMove);

  const resize = () => {
    if (disposed) return;
    cam.aspect = canvas.clientWidth / canvas.clientHeight;
    cam.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  };
  window.addEventListener("resize", resize);

  const tick = () => {
    if (disposed) return;
    frame = requestAnimationFrame(tick);
    controls.update();

    // hover check
    raycaster.setFromCamera(mouse, cam);
    const hits = raycaster.intersectObjects([...roomMeshes.values()]);
    const newHover = hits[0]?.object.userData.roomId ?? null;
    if (newHover !== hoverRoom) {
      if (hoverRoom) roomMats.get(hoverRoom)!.emissive.setHex(0x000000);
      hoverRoom = newHover;
      if (hoverRoom) roomMats.get(hoverRoom)!.emissive.setHex(0x332211);
      cfg.onRoomHover?.(hoverRoom);
    }

    renderer.render(scene, cam);
  };
  tick();

  return {
    setSun(azimuth: number, altitude: number) {
      const az = azimuth - Math.PI / 2; // convert from "north=0,clockwise" to Three coords
      const r = 20;
      const x = Math.cos(altitude) * Math.sin(az) * r;
      const y = Math.sin(altitude) * r;
      const z = -Math.cos(altitude) * Math.cos(az) * r;
      sun.position.set(x, Math.max(0.5, y), z);
      sun.target.position.set(0, 0, 0);
      sun.intensity = altitude > 0 ? 1.8 : 0.1;
      ambient.intensity = altitude > 0 ? 0.35 + Math.sin(altitude) * 0.15 : 0.08;
    },
    litRooms(ids: string[]) {
      for (const [id, mat] of roomMats) {
        const lit = ids.includes(id);
        mat.color.setStyle(ROOMS_3D.find((r) => r.id === id)!.color);
        if (lit) mat.color.multiplyScalar(1.15);
      }
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      controls.dispose();
      renderer.dispose();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
          else o.material.dispose();
        }
      });
    },
  };
}
