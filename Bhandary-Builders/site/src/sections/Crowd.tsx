import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import { useInView } from "../ui/hooks";

/**
 * "What Mangalore is talking about": the Skiper 39 crowd canvas (Open Peeps by Pablo
 * Stanley, adapted from codepen.io/zadvorsky) with thought bubbles about Bhandary.
 * Attribution: Skiper UI.
 */
function CrowdCanvas({ src, rows = 15, cols = 7 }: { src: string; rows?: number; cols?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rr = (a: number, b: number) => a + Math.random() * (b - a);
    type Peep = { rect: number[]; w: number; h: number; x: number; y: number; anchorY: number; sx: number; walk: gsap.core.Timeline | null };
    const img = new Image();
    const stage = { width: 0, height: 0 };
    const all: Peep[] = [];
    const avail: Peep[] = [];
    const crowd: Peep[] = [];
    const reset = (p: Peep) => {
      const dir = Math.random() > 0.5 ? 1 : -1;
      const offY = 100 - 250 * gsap.parseEase("power2.in")(Math.random());
      const startY = stage.height - p.h + offY;
      const startX = dir === 1 ? -p.w : stage.width + p.w;
      const endX = dir === 1 ? stage.width : 0;
      p.sx = dir;
      p.x = startX;
      p.y = startY;
      p.anchorY = startY;
      return { startY, endX };
    };
    const add = (): Peep => {
      const p = avail.splice((Math.random() * avail.length) | 0, 1)[0];
      const { startY, endX } = reset(p);
      const tl = gsap.timeline();
      tl.timeScale(rr(0.5, 1.5));
      tl.to(p, { duration: 10, x: endX, ease: "none" }, 0);
      tl.to(p, { duration: 0.25, repeat: 40, yoyo: true, y: startY - 10 }, 0);
      tl.eventCallback("onComplete", () => {
        crowd.splice(crowd.indexOf(p), 1);
        avail.push(p);
        add();
      });
      p.walk = tl;
      crowd.push(p);
      crowd.sort((a, b) => a.anchorY - b.anchorY);
      return p;
    };
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(devicePixelRatio, devicePixelRatio);
      for (const p of crowd) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(p.sx, 1);
        ctx.drawImage(img, p.rect[0], p.rect[1], p.rect[2], p.rect[3], 0, 0, p.w, p.h);
        ctx.restore();
      }
      ctx.restore();
    };
    const resize = () => {
      stage.width = canvas.clientWidth;
      stage.height = canvas.clientHeight;
      canvas.width = stage.width * devicePixelRatio;
      canvas.height = stage.height * devicePixelRatio;
      const scale = Math.min(1, stage.height / 700);
      all.forEach((p) => {
        p.w = p.rect[2] * scale;
        p.h = p.rect[3] * scale;
      });
      crowd.forEach((p) => p.walk?.kill());
      crowd.length = 0;
      avail.length = 0;
      avail.push(...all);
      while (avail.length) add().walk?.progress(Math.random());
    };
    img.onload = () => {
      const rw = img.naturalWidth / rows;
      const rh = img.naturalHeight / cols;
      for (let i = 0; i < rows * cols; i++)
        all.push({ rect: [(i % rows) * rw, ((i / rows) | 0) * rh, rw, rh], w: rw, h: rh, x: 0, y: 0, anchorY: 0, sx: 1, walk: null });
      resize();
      gsap.ticker.add(render);
    };
    img.src = src;
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      gsap.ticker.remove(render);
      crowd.forEach((p) => p.walk?.kill());
    };
  }, [src, rows, cols]);
  return <canvas ref={canvasRef} className="cw__canvas" />;
}

type Review = { q: string; n: string; p: string; r: number };
/* Sample voices for the pitch. Replace with real Google reviews before launch. */
const REVIEWS: Review[] = [
  { q: "They handed over our keys on the exact date they promised. In Mangalore, that's rare.", n: "Ramesh & Vidya", p: "Patla Garden", r: 5 },
  { q: "One home on every floor. Nobody sharing our landing. Vertica feels like a villa in the sky.", n: "Dr. Shenoy", p: "Vertica", r: 5 },
  { q: "We see the sea from the kitchen at Canyon. My mother sits by that window every evening.", n: "Prajwal K.", p: "Canyon", r: 5 },
  { q: "The pool and the library were already working the day we moved in.", n: "Ayesha", p: "Park-Inn", r: 5 },
  { q: "My shop at Iniha gets footfall from day one. Office upstairs, home ten minutes away.", n: "Nithin Pai", p: "Iniha", r: 4 },
  { q: "Bought from Dubai over video calls. Everything was explained patiently, paperwork was clean.", n: "Sandeep D'Souza", p: "Canyon", r: 5 },
  { q: "Twenty years later our Bhandary building still looks new. That's why we bought again.", n: "The Kamath family", p: "Vertica", r: 5 },
  { q: "After-sales actually picks up the phone. A leak was fixed in two days.", n: "Meera R.", p: "Park-Inn", r: 4 },
  { q: "Walking distance to school, temple and the market. Exactly what we wanted.", n: "Ganesh Bhat", p: "Patla Garden", r: 5 },
  { q: "The site visit team showed us three floors so we could choose the light we liked.", n: "Fathima & Imran", p: "Canyon", r: 5 },
];
const SLOTS = [14, 32, 50, 68, 86];

export function Crowd() {
  const [ref, inView] = useInView<HTMLElement>("0px", false);
  const [items, setItems] = useState<{ id: number; r: Review; x: number }[]>([]);
  useEffect(() => {
    if (!inView) return;
    let id = 0;
    const push = () => {
      id++;
      setItems((xs) => {
        const used = new Set(xs.map((x) => x.x));
        const free = SLOTS.filter((s) => !used.has(s));
        const x = free[(Math.random() * free.length) | 0] ?? SLOTS[id % SLOTS.length];
        return [...xs.slice(-2), { id, r: REVIEWS[id % REVIEWS.length], x }];
      });
    };
    push();
    const t = window.setInterval(push, 3200);
    return () => window.clearInterval(t);
  }, [inView]);
  return (
    <section ref={ref} className="cw" aria-labelledby="cw-h" data-arjun="Want to speak to someone who already lives in a Bhandary home? I can arrange it.">
      <div className="container cw__head">
        <span className="tag">
          <i>vii.</i> Trending in Mangalore
        </span>
        <h2 id="cw-h" className="h2">
          The city is <em>talking.</em>
        </h2>
      </div>
      <div className="cw__reviews" aria-live="polite">
        {items.map((x) => (
          <figure key={x.id} className="cw__rv" style={{ left: `clamp(170px, ${x.x}%, calc(100% - 170px))` }}>
            <span className="cw__stars" aria-label={`${x.r.r} out of 5`}>
              {"★★★★★".slice(0, x.r.r)}
              <i>{"★★★★★".slice(x.r.r)}</i>
            </span>
            <blockquote>{x.r.q}</blockquote>
            <figcaption>
              <b>{x.r.n}</b> · {x.r.p}
            </figcaption>
          </figure>
        ))}
      </div>
      <CrowdCanvas src="/img/peeps.png" />
      <p className="cw__credit">Illustration: Open Peeps by Pablo Stanley · crowd after Skiper UI · sample reviews</p>
    </section>
  );
}
