import { useEffect, useRef } from "react";
import { Spring, onFrame, reduced } from "../../motion/core";

/**
 * Arjun, drawn by hand in SVG: a young Mangalorean property advisor in a sea-teal
 * mandarin-collar shirt, round brass spectacles, a trimmed beard, and the keys to your
 * new home on his finger. Every part is its own group so he can breathe, blink, follow
 * the cursor, speak (mouth shapes follow the letters being typed) and wave.
 */
export type Mood = "happy" | "think" | "excited" | "listen";

const SKIN = "#b87a55";
const SKIN_D = "#9a6143";
const SKIN_L = "#cf9670";
const HAIR = "#1c1411";
const SHIRT = "#1f5e5b";
const SHIRT_D = "#174744";
const SHIRT_L = "#2d7470";
const BRASS = "#c39a52";

/* mouth shapes, picked by the letter being spoken */
const MOUTH = {
  rest: "M90 125.5 Q100 131 110 125.5 Q100 128.5 90 125.5 Z",
  smile: "M88.5 124.5 Q100 134.5 111.5 124.5 Q100 129 88.5 124.5 Z",
  open: "M91 123.5 Q100 121.5 109 123.5 Q107 133 100 133.5 Q93 133 91 123.5 Z",
  wide: "M89 123 Q100 120.5 111 123 Q108 137 100 137.5 Q92 137 89 123 Z",
  o: "M95.5 125 Q100 120.5 104.5 125 Q104.5 133 100 133 Q95.5 133 95.5 125 Z",
  ee: "M89.5 124 Q100 122.5 110.5 124 Q106 130.5 100 130.5 Q94 130.5 89.5 124 Z",
};
const viseme = (c: string): keyof typeof MOUTH => {
  const l = c.toLowerCase();
  if ("aä".includes(l)) return "wide";
  if ("ouw".includes(l)) return "o";
  if ("eiy".includes(l)) return "ee";
  if ("bmp".includes(l)) return "rest";
  if (/[a-z]/.test(l)) return "open";
  return "smile";
};

export function Character({
  mood = "happy",
  speaking = "",
  waving = false,
  className = "",
  track = true,
}: {
  mood?: Mood;
  /** The character currently being "said"; empty when silent. */
  speaking?: string;
  waving?: boolean;
  className?: string;
  track?: boolean;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const head = useRef<SVGGElement>(null);
  const body = useRef<SVGGElement>(null);
  const eyes = useRef<SVGGElement>(null);
  const irisL = useRef<SVGGElement>(null);
  const irisR = useRef<SVGGElement>(null);
  const browL = useRef<SVGPathElement>(null);
  const browR = useRef<SVGPathElement>(null);
  const mouth = useRef<SVGPathElement>(null);
  const arm = useRef<SVGGElement>(null);
  const keys = useRef<SVGGElement>(null);
  const st = useRef({ mood, speaking, waving });
  st.current = { mood, speaking, waving };

  useEffect(() => {
    if (mouth.current) mouth.current.setAttribute("d", speaking ? MOUTH[viseme(speaking)] : mood === "think" ? MOUTH.rest : MOUTH.smile);
  }, [speaking, mood]);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const still = reduced();
    const lookX = new Spring(0, 90, 14);
    const lookY = new Spring(0, 90, 14);
    const tilt = new Spring(0, 60, 10);
    const lift = new Spring(0, 120, 12);
    const armR = new Spring(165, 70, 9);
    const browS = new Spring(0, 160, 14);
    let blink = 0;
    let nextBlink = 1.5;
    let mx = 0;
    let my = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.38;
      mx = Math.max(-1, Math.min(1, (e.clientX - cx) / 500));
      my = Math.max(-1, Math.min(1, (e.clientY - cy) / 400));
    };
    if (track) window.addEventListener("pointermove", move, { passive: true });
    let t0 = 0;
    const off = onFrame((t, dt) => {
      if (!t0) t0 = t;
      const s = st.current;
      const time = t - t0;
      const think = s.mood === "think";
      lookX.to = think ? 0.75 : mx;
      lookY.to = think ? -0.8 : s.mood === "listen" ? 0.15 : my;
      tilt.to = think ? -5 : (still ? 0 : mx * 4) + (s.mood === "listen" ? 4 : 0);
      browS.to = think ? 1 : s.mood === "excited" ? -1.4 : s.speaking ? -0.4 + Math.sin(time * 9) * 0.25 : 0;
      lift.to = s.mood === "excited" ? -3 : 0;
      armR.to = s.waving ? -8 + Math.sin(time * 11) * 14 : 165;
      [lookX, lookY, tilt, lift, armR, browS].forEach((sp) => sp.step(dt));
      // blink
      nextBlink -= dt;
      if (nextBlink <= 0 && blink === 0) blink = 0.0001;
      if (blink > 0) {
        blink += dt / 0.16;
        if (blink >= 1) {
          blink = 0;
          nextBlink = 1.8 + Math.random() * 3.4;
          if (Math.random() < 0.18) nextBlink = 0.18; // double blink
        }
      }
      const lid = blink > 0 ? 1 - Math.sin(blink * Math.PI) * 0.92 : 1;
      const breathe = still ? 0 : Math.sin(time * 1.6) * 1.1;
      const nod = s.speaking && !still ? Math.sin(time * 6.5) * 0.9 : 0;
      body.current?.setAttribute("transform", `translate(0 ${breathe * 0.6})`);
      head.current?.setAttribute(
        "transform",
        `translate(${lookX.x * 2.5} ${breathe + nod + lift.x + lookY.x * 1.2}) rotate(${tilt.x} 100 140)`,
      );
      eyes.current?.setAttribute("transform", `translate(0 ${91 * (1 - lid)}) scale(1 ${lid})`);
      const ix = lookX.x * 2.6;
      const iy = lookY.x * 1.8;
      irisL.current?.setAttribute("transform", `translate(${ix} ${iy})`);
      irisR.current?.setAttribute("transform", `translate(${ix} ${iy})`);
      browL.current?.setAttribute("transform", `translate(0 ${-browS.x * 2.2}) rotate(${browS.x * -3} 86 78)`);
      browR.current?.setAttribute("transform", `translate(0 ${-browS.x * 2.2 - (think ? 2 : 0)}) rotate(${browS.x * 3} 114 78)`);
      arm.current?.setAttribute("transform", `rotate(${armR.x} 160 214)`);
      keys.current?.setAttribute("transform", `rotate(${Math.sin(time * 3.2) * 12 - armR.v * 0.25} 182 120)`);
    });
    return () => {
      off();
      window.removeEventListener("pointermove", move);
    };
  }, [track]);

  return (
    <svg ref={svg} className={`arjun ${className}`} viewBox="0 0 200 240" role="img" aria-label="Arjun, your Bhandary home advisor">
      <defs>
        <clipPath id="arjun-eye-l">
          <ellipse cx="86" cy="91" rx="7.4" ry="5.6" />
        </clipPath>
        <clipPath id="arjun-eye-r">
          <ellipse cx="114" cy="91" rx="7.4" ry="5.6" />
        </clipPath>
        <linearGradient id="arjun-shirt" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={SHIRT_L} />
          <stop offset="1" stopColor={SHIRT_D} />
        </linearGradient>
      </defs>

      {/* waving arm (behind body), holding the keys */}
      <g ref={arm} transform="rotate(165 160 214)">
        <path d="M150 222 C158 190 166 160 174 138 L190 144 C184 168 176 196 170 226 Z" fill="url(#arjun-shirt)" />
        <path d="M172 140 L191 146 L189 152 L170 146 Z" fill={SHIRT_L} />
        <g>
          <path d="M171 140 C168 128 170 116 176 110 C180 106 184 108 186 112 L190 122 C194 128 193 138 189 145 Z" fill={SKIN} />
          <path d="M176 111 C175 102 177 96 180 96 C183 96 184 102 183 110 Z" fill={SKIN} />
          <path d="M181 110 C181 100 184 95 187 96 C190 97 189 104 187 113 Z" fill={SKIN_L} />
          <path d="M186 114 C188 106 192 103 194 105 C196 108 192 115 190 121 Z" fill={SKIN} />
          <path d="M171 128 C166 124 163 118 165 116 C168 114 172 119 175 124 Z" fill={SKIN_D} />
        </g>
        <g ref={keys}>
          <circle cx="182" cy="120" r="6" fill="none" stroke={BRASS} strokeWidth="1.8" />
          <path d="M182 126 L182 146 M182 140 L187 140 M182 145 L186 145" stroke={BRASS} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="182" cy="128.5" r="3.8" fill="none" stroke={BRASS} strokeWidth="2.2" />
          <path d="M177 132 L172 148" stroke="#b4532a" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>

      <g ref={body}>
        {/* shoulders and shirt */}
        <path d="M24 244 C24 198 48 174 82 165 L100 178 L118 165 C152 174 176 198 176 244 Z" fill="url(#arjun-shirt)" />
        <path d="M60 244 C62 214 66 196 72 186" stroke={SHIRT_D} strokeWidth="1.4" fill="none" opacity="0.6" />
        <path d="M140 244 C138 214 134 196 128 186" stroke={SHIRT_D} strokeWidth="1.4" fill="none" opacity="0.6" />
        {/* neck */}
        <path d="M87 132 L87 164 Q100 174 113 164 L113 132 Z" fill={SKIN} />
        <path d="M87 140 Q100 152 113 140 L113 150 Q100 160 87 150 Z" fill={SKIN_D} opacity="0.55" />
        {/* mandarin collar */}
        <path d="M82 163 Q100 175 118 163 L120 172 Q100 186 80 172 Z" fill={SHIRT_L} />
        <path d="M100 176 L100 244" stroke={SHIRT_D} strokeWidth="1.6" />
        <circle cx="100" cy="190" r="1.8" fill={BRASS} />
        <circle cx="100" cy="206" r="1.8" fill={BRASS} />
        <circle cx="100" cy="222" r="1.8" fill={BRASS} />
        {/* pocket and brass pen */}
        <path d="M122 198 L142 198 L142 214 Q132 218 122 214 Z" fill="none" stroke={SHIRT_D} strokeWidth="1.3" />
        <rect x="127" y="188" width="3" height="16" rx="1.5" fill={BRASS} />
        <rect x="126.6" y="186" width="3.8" height="4" rx="1.2" fill="#e4c78d" />
      </g>

      <g ref={head}>
        {/* ears */}
        <ellipse cx="63" cy="97" rx="6.5" ry="10" fill={SKIN_D} />
        <ellipse cx="137" cy="97" rx="6.5" ry="10" fill={SKIN_D} />
        <ellipse cx="63.8" cy="97" rx="3.2" ry="6" fill={SKIN} />
        <ellipse cx="136.2" cy="97" rx="3.2" ry="6" fill={SKIN} />
        {/* face */}
        <path d="M64 82 C64 50 83 36 100 36 C117 36 136 50 136 82 L136 99 C136 125 118 143 100 143 C82 143 64 125 64 99 Z" fill={SKIN} />
        <path d="M100 36 C117 36 136 50 136 82 L136 99 C136 125 118 143 100 143 C112 132 122 112 122 92 C122 64 112 46 100 36 Z" fill={SKIN_D} opacity="0.22" />
        {/* cheeks */}
        <ellipse cx="78" cy="108" rx="7" ry="4" fill="#d9775a" opacity="0.28" />
        <ellipse cx="122" cy="108" rx="7" ry="4" fill="#d9775a" opacity="0.28" />
        {/* beard and moustache */}
        <path
          d="M65 101 C66 128 83 146 100 146 C117 146 134 128 135 101 C131 116 124 127 113 131 C108 127 92 127 87 131 C76 127 69 116 65 101 Z"
          fill={HAIR}
          opacity="0.88"
        />
        <path d="M86 121 Q93 115 100 117.5 Q107 115 114 121 Q107 119.5 100 120.5 Q93 119.5 86 121 Z" fill={HAIR} />
        {/* mouth */}
        <path ref={mouth} d={MOUTH.smile} fill="#5a2a22" />
        {/* nose */}
        <path d="M101 92 C100 101 97 105 95 108 Q100 111.5 105.5 108.5" fill="none" stroke={SKIN_D} strokeWidth="1.8" strokeLinecap="round" />
        {/* eyes */}
        <g ref={eyes}>
          <ellipse cx="86" cy="91" rx="7.4" ry="5.6" fill="#fbf6ee" />
          <ellipse cx="114" cy="91" rx="7.4" ry="5.6" fill="#fbf6ee" />
          <g clipPath="url(#arjun-eye-l)">
            <g ref={irisL}>
              <circle cx="86" cy="91.4" r="4.2" fill="#3b2418" />
              <circle cx="86" cy="91.4" r="2" fill="#0d0806" />
              <circle cx="87.6" cy="89.6" r="1.2" fill="#fff" />
            </g>
          </g>
          <g clipPath="url(#arjun-eye-r)">
            <g ref={irisR}>
              <circle cx="114" cy="91.4" r="4.2" fill="#3b2418" />
              <circle cx="114" cy="91.4" r="2" fill="#0d0806" />
              <circle cx="115.6" cy="89.6" r="1.2" fill="#fff" />
            </g>
          </g>
        </g>
        {/* brows */}
        <path ref={browL} d="M76.5 80.5 Q85 74.5 95 79" fill="none" stroke={HAIR} strokeWidth="3.4" strokeLinecap="round" />
        <path ref={browR} d="M105 79 Q115 74.5 123.5 80.5" fill="none" stroke={HAIR} strokeWidth="3.4" strokeLinecap="round" />
        {/* round brass spectacles */}
        <g fill="none" stroke={BRASS} strokeWidth="1.7">
          <circle cx="86" cy="91" r="11" />
          <circle cx="114" cy="91" r="11" />
          <path d="M97 89.5 Q100 87 103 89.5" />
          <path d="M75 88 L65 85" />
          <path d="M125 88 L135 85" />
        </g>
        <path d="M80 84 Q83 82 86 82.4" stroke="#fff" strokeWidth="1.2" opacity="0.6" fill="none" strokeLinecap="round" />
        {/* hair */}
        <path
          d="M60 90 C55 52 76 27 103 27 C129 27 146 46 141 86 C138 74 133 64 124 58 C112 66 92 67 77 59 C69 66 63 76 60 90 Z"
          fill={HAIR}
        />
        <path d="M74 44 C86 21 124 18 136 42 C124 33 106 33 96 47 C91 40 82 39 74 44 Z" fill={HAIR} />
        <path d="M96 47 C104 36 120 34 128 42" fill="none" stroke="#3a2b25" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M62 86 L66 104 L68 88 Z" fill={HAIR} />
        <path d="M138 86 L134 104 L132 88 Z" fill={HAIR} />
      </g>
    </svg>
  );
}
