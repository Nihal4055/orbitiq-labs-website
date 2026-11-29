import {
  Boxes,
  FlaskConical,
  Lightbulb,
  Presentation,
  Rocket,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { activeInitiatives } from "../content/initiatives";
import { STATUS_LABEL } from "../content/types";
import { useReducedMotion } from "./primitives";
import { useVisible } from "./Visuals";
import { SakugaButton, SakugaHint, type SakugaButtonHandle } from "./Sakuga";
import { getFx } from "../lib/fx";
import { sakugaToast } from "../lib/sakuga";

/**
 * "From project to prototype" — an innovation lab: an animated build pipeline
 * whose stages light up in turn (with Sakuga hits), and initiative cards with a
 * rotating conic border, cursor spotlight and hover tilt.
 */
const PIPE = [
  { icon: Lightbulb, t: "Idea", b: "Spot a real problem worth solving." },
  { icon: FlaskConical, t: "Experiment", b: "Test the riskiest assumption first." },
  { icon: Boxes, t: "Prototype", b: "Build something people can use." },
  { icon: Presentation, t: "Demo", b: "Show it, take the hard questions." },
  { icon: Rocket, t: "Venture", b: "Take it further with mentors." },
];
const CARD_ICONS = [Trophy, Rocket, Presentation, Users, FlaskConical, Sparkles];

export function InnovationLab() {
  const [step, setStep] = useState(0);
  const [ref, visible] = useVisible<HTMLDivElement>();
  const reduced = useReducedMotion();
  const nodeRefs = useRef<(HTMLLIElement | null)[]>([]);
  const btn = useRef<SakugaButtonHandle>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!visible || reduced) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % PIPE.length), 1700);
    return () => window.clearInterval(t);
  }, [visible, reduced]);

  useEffect(() => {
    if (!visible) return;
    const f = getFx();
    const n = nodeRefs.current[step]?.querySelector(".sc-lab__pnode");
    if (!f || !n) return;
    const c = f.at(n);
    if (step === PIPE.length - 1) {
      f.burst(c.x, c.y, { r: 46 });
      f.shards(c.x, c.y, { n: 7, speed: 200, arc: Math.PI * 2, grav: 300 });
      f.sfx("don", c.x + 40, c.y - 50, { size: 58 });
    } else {
      f.ticks(c.x + 18, c.y - 18, { n: 3, r: 12, len: 11 });
      f.puff(c.x, c.y + 20, { n: 2, size: 7 });
    }
  }, [step, visible]);

  const spot = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    if (!reduced)
      el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-4px)`;
  };
  const unspot = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <div ref={ref} className="sc-lab">
      <ol className="sc-lab__pipe" aria-label="From idea to venture">
        <span className="sc-lab__track" aria-hidden>
          <i style={{ transform: `scaleX(${step / (PIPE.length - 1)})` }} />
        </span>
        {PIPE.map((p, i) => {
          const Icon = p.icon;
          return (
            <li
              key={p.t}
              ref={(el) => void (nodeRefs.current[i] = el)}
              className={`sc-lab__pstep ${i === step ? "is-on" : ""} ${i < step ? "is-past" : ""}`}
            >
              <span className="sc-lab__pnode" aria-hidden>
                <Icon />
              </span>
              <b>{p.t}</b>
              <small>{p.b}</small>
            </li>
          );
        })}
      </ol>

      <div className="sc-lab__grid">
        {activeInitiatives("innovation").map((it, i) => {
          const Icon = CARD_ICONS[i % CARD_ICONS.length];
          return (
            <article
              key={it.id}
              className="sc-lab__card"
              style={{ ["--i" as string]: i }}
              onMouseMove={spot}
              onMouseLeave={unspot}
            >
              <span className="sc-lab__glow" aria-hidden />
              <div className="sc-lab__top">
                <span className="sc-lab__icon" aria-hidden>
                  <Icon />
                </span>
                <span className="sc-lab__n">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
              <div className="sc-lab__foot">
                <span className="sc-status">{STATUS_LABEL[it.status]}</span>
                <SakugaHint text="Open to learners from the founding cohort onwards." />
              </div>
            </article>
          );
        })}
      </div>

      <div className="sc-lab__cta">
        <p>
          Have an idea you want to build? <em>Tell us about it.</em>
        </p>
        <SakugaButton
          ref={btn}
          onClick={() => {
            sakugaToast(
              "Innovation challenges are open to every enrolled learner. Apply to join the founding cohort.",
            );
            window.setTimeout(
              () => void navigate({ to: "/school/admissions", hash: "enquire" }),
              1500,
            );
          }}
        >
          I have an idea
        </SakugaButton>
      </div>
    </div>
  );
}
