import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "./primitives";
import { useVisible } from "./Visuals";
import { SakugaToggle } from "./Sakuga";
import { react } from "../lib/fx";
import { pageSound, unlockAudio } from "../lib/pageSound";

/**
 * Magazine flipbook with a real page curl (StPageFlip, MIT): the page bends
 * from the corner you grab, with a moving fold shadow. Drag a corner, click
 * the arrows or use ←/→. A synthesised paper "riffle" plays on user turns.
 *
 * React renders the pages into a hidden source; we clone them into a host
 * element React does not own, so the library can move nodes freely without
 * breaking React's tree.
 */
type PF = {
  loadFromHTML: (items: NodeListOf<HTMLElement> | HTMLElement[]) => void;
  on: (ev: string, cb: (e: { data: unknown }) => void) => void;
  flipNext: (corner?: "top" | "bottom") => void;
  flipPrev: (corner?: "top" | "bottom") => void;
  flip: (n: number, corner?: "top" | "bottom") => void;
  turnToPage: (n: number) => void;
  getCurrentPageIndex: () => number;
  getPageCount: () => number;
  getOrientation: () => "portrait" | "landscape";
  destroy: () => void;
};

const SOUND_KEY = "sc-page-sound";

export function FlipBook({
  pages,
  label,
  autoplay = true,
}: {
  pages: ReactNode[];
  label: string;
  autoplay?: boolean;
}) {
  const srcRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pfRef = useRef<PF | null>(null);
  const [page, setPage] = useState(0);
  const [count, setCount] = useState(pages.length);
  const [portrait, setPortrait] = useState(false);
  const [ready, setReady] = useState(false);
  const [sound, setSound] = useState(true);
  const soundRef = useRef(true);
  soundRef.current = sound;
  const touched = useRef(false);
  const lastUser = useRef(0);
  const hover = useRef(false);
  const reduced = useReducedMotion();
  const [visRef, visible] = useVisible<HTMLDivElement>();

  useEffect(() => {
    const v = localStorage.getItem(SOUND_KEY);
    if (v !== null) setSound(v === "1");
  }, []);

  /* build the book */
  useEffect(() => {
    const src = srcRef.current;
    const mount = mountRef.current;
    if (!src || !mount) return;
    let pf: PF | null = null;
    let host: HTMLDivElement | null = null;
    let killed = false;
    (async () => {
      const { PageFlip } = (await import("page-flip")) as unknown as {
        PageFlip: new (el: HTMLElement, o: object) => PF;
      };
      if (killed) return;
      host = document.createElement("div");
      host.className = "sc-fb__host";
      mount.appendChild(host);
      const nodes = Array.from(src.children).map((c, i, all) => {
        const el = document.createElement("div");
        el.className = "sc-fbp";
        void i;
        void all;
        el.appendChild(c.cloneNode(true));
        el.querySelectorAll("img").forEach((img) => img.setAttribute("loading", "eager"));
        host!.appendChild(el);
        return el;
      });
      pf = new PageFlip(host, {
        width: 520,
        height: 693,
        size: "stretch",
        minWidth: 260,
        maxWidth: 760,
        minHeight: 347,
        maxHeight: 1013,
        showCover: false,
        usePortrait: true,
        mobileScrollSupport: true,
        maxShadowOpacity: 0.55,
        drawShadow: true,
        flippingTime: reduced ? 250 : 950,
        showPageCorners: !reduced,
        swipeDistance: 24,
      });
      pf.loadFromHTML(nodes);
      pfRef.current = pf;
      setCount(pf.getPageCount());
      setPortrait(pf.getOrientation() === "portrait");
      setReady(true);
      pf.on("flip", (e) => {
        const i = Number(e.data);
        setPage(i);
        const user = performance.now() - lastUser.current < 2200;
        if (user) {
          if (soundRef.current) pageSound();
          if (stageRef.current) react.pageTurn(stageRef.current, 1);
        }
      });
      pf.on("changeOrientation", (e) => setPortrait(e.data === "portrait"));
      pf.on("changeState", (e) => {
        if (e.data === "user_fold" || e.data === "fold_corner") {
          touched.current = true;
          lastUser.current = performance.now();
        }
      });
    })();
    return () => {
      killed = true;
      try {
        pf?.destroy();
      } catch {
        /* already gone */
      }
      host?.remove();
      pfRef.current = null;
    };
    // pages are static per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* gentle autoplay while visible and untouched */
  useEffect(() => {
    if (!autoplay || !ready || !visible || reduced) return;
    const t = window.setInterval(() => {
      const pf = pfRef.current;
      if (!pf || touched.current || hover.current) return;
      if (pf.getCurrentPageIndex() >= pf.getPageCount() - 2) pf.turnToPage(0);
      else pf.flipNext("bottom");
    }, 4600);
    return () => window.clearInterval(t);
  }, [autoplay, ready, visible, reduced]);

  const user = (fn: (pf: PF) => void) => {
    const pf = pfRef.current;
    if (!pf) return;
    touched.current = true;
    lastUser.current = performance.now();
    unlockAudio();
    fn(pf);
  };

  const last = Math.max(0, count - 1);
  const shown =
    portrait || page >= last ? `${page + 1}` : `${page + 1}–${Math.min(count, page + 2)}`;

  return (
    <div
      ref={visRef}
      className="sc-fb"
      onMouseEnter={() => (hover.current = true)}
      onMouseLeave={() => (hover.current = false)}
      onPointerDown={() => {
        touched.current = true;
        lastUser.current = performance.now();
        unlockAudio();
      }}
    >
      <div
        ref={stageRef}
        className="sc-fb__stage"
        role="region"
        aria-roledescription="flipbook"
        aria-label={`${label}, page ${shown} of ${count}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") user((pf) => pf.flipNext());
          if (e.key === "ArrowLeft") user((pf) => pf.flipPrev());
        }}
      >
        <button
          type="button"
          className="sc-fb__arrow sc-fb__arrow--prev"
          aria-label="Previous page"
          disabled={page === 0}
          onClick={() => user((pf) => pf.flipPrev())}
        >
          <ChevronLeft aria-hidden />
        </button>
        <div ref={mountRef} className={`sc-fb__mount ${ready ? "is-ready" : ""}`} />
        <button
          type="button"
          className="sc-fb__arrow sc-fb__arrow--next"
          aria-label="Next page"
          disabled={page >= last}
          onClick={() => user((pf) => pf.flipNext())}
        >
          <ChevronRight aria-hidden />
        </button>
      </div>

      <div className="sc-fb__bar">
        <button
          type="button"
          aria-label="Fullscreen"
          onClick={() => {
            const el = stageRef.current;
            if (!el) return;
            if (document.fullscreenElement) void document.exitFullscreen();
            else void el.requestFullscreen?.();
          }}
        >
          <Maximize2 aria-hidden />
        </button>
        <span className="sc-fb__count">
          {shown}/{count}
        </span>
        <button type="button" aria-label="First page" onClick={() => user((pf) => pf.flip(0))}>
          <ChevronFirst aria-hidden />
        </button>
        <input
          type="range"
          min={0}
          max={last}
          value={page}
          onChange={(e) => user((pf) => pf.flip(+e.target.value))}
          aria-label="Page"
          style={{ ["--p" as string]: `${(page / Math.max(1, last)) * 100}%` }}
        />
        <button type="button" aria-label="Last page" onClick={() => user((pf) => pf.flip(last))}>
          <ChevronLast aria-hidden />
        </button>
        <span className="sc-fb__sound">
          <SakugaToggle
            label="Page sound"
            checked={sound}
            onChange={(v) => {
              setSound(v);
              localStorage.setItem(SOUND_KEY, v ? "1" : "0");
              if (v) {
                unlockAudio();
                pageSound();
              }
            }}
          />
        </span>
      </div>

      {/* hidden source pages (React-owned); cloned into the book above */}
      <div ref={srcRef} className="sc-fb__src" aria-hidden>
        {pages.map((p, i) => (
          <div key={i}>{p}</div>
        ))}
      </div>
    </div>
  );
}
