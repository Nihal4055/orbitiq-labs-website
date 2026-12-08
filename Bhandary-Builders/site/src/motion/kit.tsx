import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Spring, onFrame } from "./core";

/** Headline that rises word by word out of line masks. `*word*` renders in serif italic. */
export function Split({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
  style,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  let i = 0;
  const parts = text.split(/(\*[^*]+\*|\n)/).filter(Boolean);
  return (
    <Tag className={`split ${className}`} style={{ ...style, ["--d" as string]: `${delay}ms` }} aria-label={text.replace(/\*/g, "")}>
      {parts.map((part, k) => {
        if (part === "\n") return <br key={k} />;
        const em = part.startsWith("*");
        const words = (em ? part.slice(1, -1) : part).split(" ");
        return (
          <Fragment key={k}>
            {words.map((w, j) =>
              w ? (
                <Fragment key={j}>
                  <span className="w" aria-hidden>
                    <span style={{ ["--i" as string]: i++ }}>{em ? <em>{w}</em> : w}</span>
                  </span>
                  {j < words.length - 1 || /\s$/.test(part) ? " " : ""}
                </Fragment>
              ) : (
                " "
              ),
            )}
          </Fragment>
        );
      })}
    </Tag>
  );
}

/** Button with a rolling label. */
export function Btn({
  children,
  icon = "arrow",
  ...rest
}: { children: ReactNode; icon?: "arrow" | "down" | "play" | "none" } & React.ComponentProps<"span">) {
  return (
    <>
      <span {...rest}>
        <b>{children}</b>
        <b aria-hidden>{children}</b>
      </span>
      {icon !== "none" ? (
        <i aria-hidden>
          <Icon name={icon} />
        </i>
      ) : null}
    </>
  );
}

export function Icon({ name }: { name: "arrow" | "down" | "play" | "close" | "plus" | "left" | "right" }) {
  const p = {
    arrow: "M5 19 19 5M8 5h11v11",
    down: "M12 4v16M5 13l7 7 7-7",
    play: "M8 5v14l11-7z",
    close: "M6 6l12 12M18 6 6 18",
    plus: "M12 5v14M5 12h14",
    left: "M19 12H5M11 5l-7 7 7 7",
    right: "M5 12h14M13 5l7 7-7 7",
  }[name];
  return (
    <svg viewBox="0 0 24 24" fill={name === "play" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={p} />
    </svg>
  );
}

/** Custom cursor: a dot, a lagging ring and a label disc for [data-cursor="View"] etc. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const lab = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const sx = new Spring(-100, 260, 26);
    const sy = new Spring(-100, 260, 26);
    let x = -100;
    let y = -100;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      sx.to = x;
      sy.to = y;
      const t = e.target as Element | null;
      const c = t?.closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(c?.dataset.cursor ?? "");
      setHover(!!t?.closest?.("a, button, [role=button], input, select, label"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    const off = onFrame((_t, dt) => {
      sx.step(dt);
      sy.step(dt);
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${sx.x}px,${sy.x}px,0)`;
      if (lab.current) lab.current.style.transform = `translate3d(${sx.x}px,${sy.x}px,0)`;
    });
    return () => {
      window.removeEventListener("pointermove", move);
      off();
    };
  }, []);
  return (
    <>
      <div className={`cur${hover && !label ? " is-hover" : ""}`} aria-hidden>
        <div ref={dot}>
          <span className="cur__dot" />
        </div>
        <div ref={ring} style={{ position: "absolute", inset: 0 }}>
          <span className="cur__ring" style={{ opacity: label ? 0 : 1 }} />
        </div>
      </div>
      <div className={`cur-l${label ? " is-on" : ""}`} aria-hidden>
        <div ref={lab}>
          <span className="cur__label">{label}</span>
        </div>
      </div>
    </>
  );
}

/** An image framed in an arch that opens as it enters and drifts inside its frame on scroll. */
export function Arch({
  src,
  alt = "",
  className = "",
  ratio = "3 / 4",
  shape = "arch",
  delay = 0,
  pos,
}: {
  src: string;
  alt?: string;
  className?: string;
  ratio?: string;
  shape?: "arch" | "round" | "square";
  delay?: number;
  pos?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let off: (() => void) | null = null;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !off)
        off = onFrame(() => {
          const r = el.getBoundingClientRect();
          const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
          if (img.current) img.current.style.transform = `translate3d(0, ${(p * -9).toFixed(2)}%, 0) scale(1.18)`;
        });
      else if (!e.isIntersecting && off) {
        off();
        off = null;
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      off?.();
    };
  }, []);
  return (
    <div ref={box} className={`arch is-${shape} ${className}`} style={{ aspectRatio: ratio, ["--d" as string]: `${delay}ms` }} data-r="arch">
      <img ref={img} src={src} alt={alt} loading="lazy" decoding="async" style={pos ? { objectPosition: pos } : undefined} />
    </div>
  );
}
