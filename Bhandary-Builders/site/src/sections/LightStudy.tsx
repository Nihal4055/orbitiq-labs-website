import { useEffect, useMemo, useRef, useState } from "react";
import { PROJECTS } from "../data/projects";

/**
 * Light study v2: a real-time 3D apartment with the real sun over Mangalore casting shadows.
 * The arc control is a sundial: drag the sun along the path to change the hour. Month buttons
 * shift the arc's tilt. The scene shows which rooms get the light and how the shadows fall.
 */
const LAT = 12.87;
const LON = 74.88;
const rad = Math.PI / 180;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function sun(month: number, hour: number) {
  const N = Math.round(month * 30.4 + 15);
  const B = (360 / 365) * (N - 81) * rad;
  const decl = 23.44 * Math.sin(B) * rad;
  const eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  const lst = hour + (4 * (LON - 82.5) + eot) / 60;
  const H = 15 * (lst - 12) * rad;
  const phi = LAT * rad;
  const alt = Math.asin(Math.sin(phi) * Math.sin(decl) + Math.cos(phi) * Math.cos(decl) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(decl) * Math.cos(phi)) + Math.PI;
  const H0 = Math.acos(-Math.tan(phi) * Math.tan(decl)) / rad / 15;
  const noon = 12 - (4 * (LON - 82.5) + eot) / 60;
  return { alt, az, rise: noon - H0, set: noon + H0 };
}
const hm = (h: number) => {
  const H = Math.floor(h);
  const M = Math.round((h - H) * 60);
  return `${H % 12 || 12}:${String(M).padStart(2, "0")} ${H < 12 ? "am" : "pm"}`;
};

// room IDs match scene.ts
const ROOM_NAMES: Record<string, string> = {
  liv: "Living",
  kit: "Kitchen",
  din: "Dining",
  b1: "Bedroom 1",
  b2: "Bedroom 2",
  b3: "Bedroom 3",
  bal: "Balcony",
};

export function LightStudy({ initial = 0 }: { initial?: number }) {
  const homes = PROJECTS.filter((p) => p.kind !== "Commercial");
  const [pi, setPi] = useState(Math.min(initial, homes.length - 1));
  const [month, setMonth] = useState(3);
  const [hour, setHour] = useState(17.5);
  const [hoverRoom, setHoverRoom] = useState<string | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<any>(null);
  const arcRef = useRef<SVGSVGElement>(null);
  const drag = useRef<{ h: number } | null>(null);

  const p = homes[pi];
  const s = useMemo(() => sun(month, hour), [month, hour]);
  const up = s.alt > 0;
  const altDeg = s.alt / rad;
  const tone = !up ? "night" : altDeg < 12 ? (hour < 12 ? "dawn" : "dusk") : "day";

  // which rooms are lit (simplified: faces the sun and sun is up)
  const lit = useMemo(() => {
    if (!up) return [];
    // mock: rooms facing roughly toward the sun
    const azDeg = (s.az / rad) % 360;
    const out: string[] = [];
    // north-facing
    if (azDeg > 315 || azDeg < 45) out.push("liv", "kit", "b1");
    // east-facing
    if (azDeg > 45 && azDeg < 135) out.push("b1");
    // south-facing
    if (azDeg > 135 && azDeg < 225) out.push("b2", "b3");
    // west-facing
    if (azDeg > 225 && azDeg < 315) out.push("liv", "b3", "bal");
    return out;
  }, [up, s.az]);

  const litNames = lit.map((id) => ROOM_NAMES[id]).join(", ") || "None";

  useEffect(() => {
    if (!canvas.current) return;
    let alive = true;
    import("./light/scene").then(({ createLightScene }) => {
      if (!alive || !canvas.current) return;
      scene.current = createLightScene({
        canvas: canvas.current,
        onRoomHover: setHoverRoom,
      });
      scene.current.setSun(s.az, s.alt);
      scene.current.litRooms(lit);
    });
    return () => {
      alive = false;
      scene.current?.dispose();
      scene.current = null;
    };
  }, [pi]);

  useEffect(() => {
    scene.current?.setSun(s.az, s.alt);
    scene.current?.litRooms(lit);
  }, [s.az, s.alt, lit]);

  // arc sundial: the sun moves along a path; drag it to change hour
  const W = 400;
  const H = 220;
  const cx = W / 2;
  const cy = H - 20;
  const rBase = 160;
  // tilt the arc by season (higher in summer)
  const tilt = Math.sin((month / 12) * Math.PI * 2 - Math.PI / 2) * 20;
  const arcPath = (() => {
    let d = "";
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      const h = s.rise + (s.set - s.rise) * t;
      const ss = sun(month, h);
      if (ss.alt < 0.01) continue;
      const a = Math.PI - (h - 6) * (Math.PI / 12);
      const r = rBase + tilt - (1 - Math.sin(ss.alt)) * 50;
      const x = cx + Math.cos(a) * r;
      const y = cy - Math.sin(a) * r * 0.6;
      d += (d ? " L" : "M") + `${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return d;
  })();

  // sun position on arc
  const sunOnArc = (() => {
    const a = Math.PI - (hour - 6) * (Math.PI / 12);
    const r = rBase + tilt - (1 - (up ? Math.sin(s.alt) : 0)) * 50;
    return { x: cx + Math.cos(a) * r, y: cy - Math.sin(a) * r * 0.6 };
  })();

  const onArcDown = (e: React.PointerEvent) => {
    drag.current = { h: hour };
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onArcMove = (e: React.PointerEvent) => {
    if (!drag.current || !arcRef.current) return;
    const rect = arcRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const scale = W / rect.width;
    const dx = (mx * scale - cx) / rBase;
    const dy = -(my * scale - cy) / (rBase * 0.6);
    const ang = Math.atan2(dy, dx);
    const h = 6 + (Math.PI - ang) / (Math.PI / 12);
    setHour(Math.max(s.rise, Math.min(s.set, h)));
  };
  const onArcUp = () => {
    drag.current = null;
  };

  return (
    <section className={`sec ls3 is-${tone}`} data-arjun="Ask me which homes get the evening light over the sea.">
      <div className="container ls3__grid">
        <div className="ls3__copy">
          <span className="tag">
            <i>v.</i> Light study
          </span>
          <h2 className="h2">
            Know where the sun <em>falls before you buy.</em>
          </h2>
          <p className="lead">The real sun over Mangalore, for any month and any hour, through the windows of a typical floor.</p>

          <div className="ls3__ctl">
            <div className="ls3__pick" role="radiogroup" aria-label="Project">
              {homes.map((h, i) => (
                <button key={h.slug} type="button" role="radio" aria-checked={i === pi} onClick={() => setPi(i)}>
                  {h.short}
                </button>
              ))}
            </div>
            <div className="ls3__months" role="radiogroup" aria-label="Month">
              {MONTHS.map((m, i) => (
                <button key={m} type="button" role="radio" aria-checked={i === month} onClick={() => setMonth(i)}>
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="ls3__read">
            <b className="serif">{hm(hour)}</b>
            <span>
              {!up
                ? "The sun is down. The breeze off the sea does the work now."
                : `Sun ${Math.round(altDeg)}° high. Rooms in light: ${litNames}.`}
            </span>
            {hoverRoom ? <small>Hover: {ROOM_NAMES[hoverRoom]}</small> : null}
          </div>
        </div>

        <div className="ls3__stage">
          <canvas ref={canvas} className="ls3__canvas" />
          <svg ref={arcRef} viewBox={`0 0 ${W} ${H}`} className="ls3__arc" onPointerDown={onArcDown} onPointerMove={onArcMove} onPointerUp={onArcUp} onPointerLeave={onArcUp}>
            <defs>
              <radialGradient id="ls3-sun">
                <stop offset="0" stopColor="#fff9e6" />
                <stop offset="1" stopColor="#ffd98f" stopOpacity="0.3" />
              </radialGradient>
            </defs>
            <path d={arcPath} className="ls3__path" />
            {up ? (
              <g transform={`translate(${sunOnArc.x} ${sunOnArc.y})`} style={{ cursor: "grab" }}>
                <circle r="28" fill="url(#ls3-sun)" opacity="0.6" />
                <circle r="9" fill="#fff1cf" stroke="#f0b48e" strokeWidth="1.5" />
              </g>
            ) : null}
            <text x={cx} y={H - 4} className="ls3__hint">
              Drag the sun
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
