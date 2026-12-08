import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useScrub, reduced, range } from "../motion/core";
import { Btn } from "../motion/kit";
import { YEARS } from "../data/projects";

/* The foreground plate is 1672×941; the tower's left edge sits at x=1064. */
const IMG_W = 1672;
const IMG_H = 941;
const TOWER_X = 1064;

/**
 * Opening: a laterite screen with one small arch of sky. The arch widens to the whole
 * screen, "Redefined" rises letter by letter, then the tower and the trees grow up out of
 * the ground in front of it. The word is measured live so it always ends before the tower.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const sky = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLHeadingElement>(null);
  const big = useRef<HTMLSpanElement>(null);
  const fg = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const at = reduced() ? [0, 0, 0, 0] : [600, 1900, 2500, 3500];
    const ts = at.map((ms, i) => window.setTimeout(() => setStage(i + 1), ms));
    document.documentElement.classList.add("intro");
    const done = window.setTimeout(() => document.documentElement.classList.remove("intro"), reduced() ? 0 : 3400);
    return () => {
      ts.forEach(clearTimeout);
      clearTimeout(done);
      document.documentElement.classList.remove("intro");
    };
  }, []);

  // Fit "Redefined" between the left gutter and the tower.
  useLayoutEffect(() => {
    const fit = () => {
      const el = root.current;
      const b = big.current;
      if (!el || !b) return;
      const W = el.clientWidth;
      const H = el.clientHeight;
      const m = W < 820;
      setMobile(m);
      const posX = m ? 0.74 : 0.62;
      const s = Math.max(W / IMG_W, H / IMG_H);
      const towerLeft = (W - IMG_W * s) * posX + TOWER_X * s;
      const gutter = Math.max(20, Math.min(64, W * 0.04));
      const target = m ? W - gutter * 2 : towerLeft - gutter - W * 0.018;
      b.style.fontSize = "100px";
      const w100 = b.scrollWidth || 1;
      const size = Math.min((target / w100) * 100, H * (m ? 0.2 : 0.3));
      b.style.fontSize = `${size.toFixed(1)}px`;
      el.style.setProperty("--word", `${size.toFixed(1)}px`);
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useScrub(
    root,
    (p) => {
      const q = range(p, 0.5, 1);
      if (sky.current) sky.current.style.transform = `translate3d(0, ${q * 14}%, 0) scale(${1 + q * 0.06})`;
      if (word.current) word.current.style.transform = `translate3d(0, ${q * 62}%, 0)`;
      if (fg.current) fg.current.style.transform = `translate3d(0, ${-q * 4}%, 0) scale(${1 + q * 0.07})`;
      if (copy.current) copy.current.style.opacity = String(1 - range(q, 0.05, 0.45));
    },
    "through",
  );

  return (
    <section
      ref={root}
      className={["hero", ...[1, 2, 3, 4].filter((n) => n <= stage).map((n) => `s${n}`), mobile ? "is-m" : ""].join(" ")}
      aria-labelledby="hero-h"
    >
      <div className="hero__intro-cap" aria-hidden>
        <span>Mangalore</span>
        <span>since 2003</span>
      </div>
      <div className="hero__skywrap">
        <div ref={sky} className="hero__sky">
          <img src="/img/hero-sky.webp" alt="" />
          <span className="hero__cloud c1" />
          <span className="hero__cloud c2" />
          <span className="hero__sun" />
        </div>
      </div>

      <h1 id="hero-h" ref={word} className="hero__word">
        <span className="hero__pre">
          Lifestyle<em>…</em>
        </span>
        <span ref={big} className="hero__big" aria-label="redefined">
          {"Redefined".split("").map((c, i) => (
            <span key={i} style={{ ["--i" as string]: i }} aria-hidden>
              {c}
            </span>
          ))}
        </span>
      </h1>

      <div ref={fg} className="hero__fg">
        <img src="/img/hero-fg-new.webp" alt="A Bhandary residential tower rising above the trees in Mangalore" />
      </div>
      <div className="hero__haze" aria-hidden />

      <div ref={copy} className="hero__copy">
        <p className="hero__lede">
          Homes that hold the sea breeze, the monsoon and the light. <em>Built in Mangalore, for Mangalore.</em>
        </p>
        <div className="hero__cta">
          <Link to="/find" className="btn is-laterite">
            <Btn>Find my home</Btn>
          </Link>
          <Link to="/projects" className="btn is-line-l hero__ghost">
            <Btn icon="none">See the five</Btn>
          </Link>
        </div>
      </div>

      <dl className="hero__ledger">
        <div>
          <dt>Years building</dt>
          <dd>{YEARS}</dd>
        </div>
        <div>
          <dt>Handed over</dt>
          <dd>14</dd>
        </div>
        <div>
          <dt>Families home</dt>
          <dd>500+</dd>
        </div>
      </dl>
      <span className="hero__scroll" aria-hidden>
        <i />
      </span>
    </section>
  );
}
