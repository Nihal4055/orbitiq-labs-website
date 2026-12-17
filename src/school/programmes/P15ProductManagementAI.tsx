import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { programmeBySlug, formatsFor } from "../content/programmes";
import { divisionBySlug } from "../content/divisions";
import { FEES } from "../content/admissions";
import { DISCLOSURE } from "../content/institution";
import { Price, SLink } from "../components/primitives";
import { FAQ } from "../components/Interactive";
import { AdmissionsEnquiryForm } from "../components/Forms";
import { PageFeedback } from "../components/Engage";
import { useSeen } from "../components/about/AboutParts";
import { photo } from "../components/academics/AcadParts";

/**
 * Programme · Research & Discovery · Postgraduate Programme in Product Management & AI.
 * For graduates and professionals moving into product. Built as a product war room:
 * a live spec, a metric tree and an AI confidence-threshold trade-off. Prefix .p15-.
 */
const SLUG = "pg-product-management-ai";
const pad = (n: number) => String(n).padStart(2, "0");
function useReady(ms = 80) {
  const [r, setR] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setR(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return r;
}

/* ───────── Hero: a product spec being written, with its north-star metric ───────── */
const SPEC = [
  ["Problem", "Support agents spend 40% of their day on repeat questions."],
  ["Users", "Agents at a partner logistics company · 120 people"],
  ["Bet", "An AI draft-reply that agents approve with one click."],
  ["Eval", "≥ 90% of drafts accepted unedited on 500 real tickets."],
  ["Guardrail", "Low-confidence tickets go straight to a human."],
];
function SpecDoc() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setN((x) => (x + 1) % (SPEC.length + 2)), 1300);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="p15-spec" aria-hidden>
      <header>
        <span className="p15-spec__dots">
          <i />
          <i />
          <i />
        </span>
        <b>PRD · AI draft replies</b>
        <span className="p15-spec__st">{n > SPEC.length ? "Approved ✓" : "In review"}</span>
      </header>
      <div className="p15-spec__body">
        {SPEC.map(([k, v], i) => (
          <div key={k} className={i < n ? "is-on" : undefined}>
            <small>{k}</small>
            <p>{v}</p>
          </div>
        ))}
      </div>
      <div className="p15-nsm">
        <small>North-star metric</small>
        <b>Tickets resolved per agent-hour</b>
        <span>
          4.2 <em>→ 6.8</em>
        </span>
      </div>
      <span className="p15-stk s0">user interviews · 14</span>
      <span className="p15-stk s1">A/B · +18% ✓</span>
    </div>
  );
}
function Hero() {
  const ready = useReady();
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  return (
    <section className={`p15-hero${ready ? " is-ready" : ""}`} aria-labelledby="p15-h">
      <div className="sc-container p15-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics/research-discovery">{d.shortName}</SLink>
            <span>/</span>
            <span aria-current="page">Programme {p.n}</span>
          </nav>
          <span className="p15-tag">Postgraduate · graduates & working professionals</span>
          <h1 id="p15-h" className="p15-hero__title">
            <span className="ln">
              <span>Decide what AI</span>
            </span>
            <span className="ln">
              <span>should build,</span>
            </span>
            <span className="ln">
              <em>and prove it was worth it.</em>
            </span>
          </h1>
          <p className="p15-hero__name">{p.title}</p>
          <p className="p15-hero__lead">{p.short}</p>
          <div className="p15-hero__btns">
            <SLink href="#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#metrics" className="sc-btn sc-btn--ghost">
              Move the metric <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="p15-hero__stats">
            <div>
              <dd>{pad(p.modules.length)}</dd>
              <dt>modules</dt>
            </div>
            <div>
              <dd>4·12</dd>
              <dt>months</dt>
            </div>
            <div>
              <dd>{p.mix.find((m) => /Build/.test(m.label))?.value}%</dd>
              <dt>hands-on product work</dt>
            </div>
          </dl>
        </div>
        <SpecDoc />
      </div>
    </section>
  );
}

/* ───────── Curriculum: the product lifecycle as a lane of stages ───────── */
function Lifecycle() {
  const p = programmeBySlug(SLUG)!;
  const [a, setA] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const m = p.modules[a];
  return (
    <div ref={ref} className={`p15-lc${seen ? " is-in" : ""}`}>
      <div className="p15-lc__lane" role="tablist" aria-label="Modules">
        <span className="p15-lc__bar" style={{ width: `${(a / (p.modules.length - 1)) * 100}%` }} />
        {p.modules.map((x, i) => (
          <button
            key={x.title}
            type="button"
            role="tab"
            aria-selected={i === a}
            className={`${i === a ? "is-on" : ""}${i < a ? " is-done" : ""}`}
            style={{ ["--i" as string]: i }}
            onClick={() => setA(i)}
            onMouseEnter={() => setA(i)}
          >
            <span>{pad(i + 1)}</span>
            <b>{x.title}</b>
          </button>
        ))}
      </div>
      <article className="p15-lc__card" key={m.title} role="tabpanel" aria-live="polite">
        <div>
          <span className="p15-k">Module {pad(a + 1)}</span>
          <h3>{m.title}</h3>
          <p>{m.outcome}.</p>
        </div>
        <ul>
          {m.topics.map((t, i) => (
            <li key={t} style={{ ["--i" as string]: i }}>
              <Check aria-hidden /> {t}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

/* ───────── Metric tree: which lever moves the north star most? ───────── */
const LEVERS = [
  { k: "New users / week", base: 1200, unit: "", step: 0.05 },
  { k: "Activation rate", base: 0.42, unit: "%", step: 0.05 },
  { k: "Week-4 retention", base: 0.3, unit: "%", step: 0.05 },
  { k: "Tasks per active user", base: 5, unit: "", step: 0.05 },
];
function MetricTree() {
  const [lift, setLift] = useState([0, 0, 0, 0]);
  const val = (i: number) => LEVERS[i].base * (1 + lift[i]);
  const nsm = (l: number[]) => LEVERS.reduce((m, x, i) => m * x.base * (1 + l[i]), 1);
  const base = nsm([0, 0, 0, 0]);
  const now = nsm(lift);
  const budget = 0.3;
  const used = lift.reduce((s, x) => s + x, 0);
  const fmt = (i: number) =>
    LEVERS[i].unit === "%"
      ? `${Math.round(val(i) * 100)}%`
      : Math.round(val(i)).toLocaleString("en-IN");
  return (
    <div className="p15-mt">
      <div className="p15-mt__tree">
        <div className="p15-mt__root">
          <small>North star · weekly tasks completed</small>
          <b>{Math.round(now).toLocaleString("en-IN")}</b>
          <em>{now > base ? `▲ ${Math.round((now / base - 1) * 100)}%` : "baseline"}</em>
        </div>
        <svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden>
          {[50, 150, 250, 350].map((x) => (
            <path key={x} d={`M200 0 C 200 30, ${x} 30, ${x} 60`} />
          ))}
        </svg>
        <div className="p15-mt__leaves">
          {LEVERS.map((l, i) => (
            <div key={l.k} className={lift[i] ? "is-on" : undefined}>
              <small>{l.k}</small>
              <b>{fmt(i)}</b>
              <div>
                <button
                  type="button"
                  aria-label={`Lower ${l.k}`}
                  disabled={!lift[i]}
                  onClick={() =>
                    setLift((x) =>
                      x.map((v, j) => (j === i ? Math.max(0, +(v - l.step).toFixed(2)) : v)),
                    )
                  }
                >
                  −
                </button>
                <span>+{Math.round(lift[i] * 100)}%</span>
                <button
                  type="button"
                  aria-label={`Raise ${l.k}`}
                  disabled={used >= budget - 0.001}
                  onClick={() =>
                    setLift((x) => x.map((v, j) => (j === i ? +(v + l.step).toFixed(2) : v)))
                  }
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <aside className="p15-mt__side">
        <span className="p15-k">Your quarter</span>
        <b>
          {Math.round((budget - used) * 100)}% <small>of improvement budget left</small>
        </b>
        <i className="p15-mt__meter">
          <em style={{ width: `${(used / budget) * 100}%` }} />
        </i>
        <p>
          Every lever multiplies the others. Spread your 30% across levers, or bet it on one, and
          compare the result. That trade-off is the job.
        </p>
        <button type="button" className="p15-btn" onClick={() => setLift([0, 0, 0, 0])}>
          Reset the quarter
        </button>
      </aside>
    </div>
  );
}

/* ───────── AI threshold: when should the model answer, and when hand to a human? ───────── */
const TICKETS = Array.from({ length: 40 }, (_, i) => {
  const c = Math.round((((i * 37) % 100) / 100) * 100) / 100;
  const right = c > 0.35 ? (i * 13) % 10 < 9 - (c < 0.6 ? 2 : 0) : (i * 7) % 10 < 4;
  return { c, right };
});
function Threshold() {
  const [t, setT] = useState(70);
  const auto = TICKETS.filter((x) => x.c * 100 >= t);
  const wrong = auto.filter((x) => !x.right).length;
  const human = TICKETS.length - auto.length;
  const autoRate = Math.round((auto.length / TICKETS.length) * 100);
  const errRate = auto.length ? Math.round((wrong / auto.length) * 100) : 0;
  const verdict =
    errRate > 10
      ? "Too risky: customers get wrong answers. Raise the bar."
      : autoRate < 35
        ? "Safe but barely useful: humans still do most of the work."
        : "A launchable balance. Ship it behind a monitored rollout.";
  return (
    <div className="p15-th">
      <div className="p15-th__grid" aria-hidden>
        {TICKETS.map((x, i) => {
          const isAuto = x.c * 100 >= t;
          return (
            <span
              key={i}
              className={isAuto ? (x.right ? "a-ok" : "a-bad") : "h"}
              style={{ ["--i" as string]: i }}
              title={`${Math.round(x.c * 100)}%`}
            />
          );
        })}
      </div>
      <div className="p15-th__ctl">
        <label>
          <span>
            Model answers on its own above <b>{t}% confidence</b>
          </span>
          <input
            type="range"
            min={20}
            max={95}
            step={5}
            value={t}
            onChange={(e) => setT(+e.target.value)}
          />
        </label>
        <dl>
          <div>
            <dt>Answered by AI</dt>
            <dd>{autoRate}%</dd>
          </div>
          <div className={errRate > 10 ? "is-bad" : undefined}>
            <dt>Wrong answers sent</dt>
            <dd>{errRate}%</dd>
          </div>
          <div>
            <dt>Sent to a human</dt>
            <dd>{human}</dd>
          </div>
        </dl>
        <p className="p15-th__v" key={verdict}>
          {verdict}
        </p>
        <ul className="p15-th__key">
          <li className="a-ok">AI, correct</li>
          <li className="a-bad">AI, wrong</li>
          <li className="h">Human</li>
        </ul>
      </div>
    </div>
  );
}

/* ───────── Capstone ───────── */
function Capstone() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const steps = ["Discovery", "Spec", "Eval", "Experiment", "Launch"];
  return (
    <div ref={ref} className={`p15-cap${seen ? " is-in" : ""}`}>
      <div>
        <span className="p15-k is-light">Capstone</span>
        <h2 className="p15-h2 is-light">
          From problem <em>to launch plan.</em>
        </h2>
        <p className="p15-cap__body">{p.capstone.body}</p>
        <ol className="p15-cap__proj">
          {p.projects.map((x, i) => (
            <li key={x} style={{ ["--i" as string]: i }}>
              <span>{pad(i + 1)}</span>
              {x}
            </li>
          ))}
        </ol>
      </div>
      <ol className="p15-gate" aria-hidden>
        {steps.map((s, i) => (
          <li key={s} style={{ ["--i" as string]: i }}>
            <span>
              <Check />
            </span>
            <b>{s}</b>
            <small>gate {pad(i + 1)}</small>
          </li>
        ))}
      </ol>
    </div>
  );
}
const NEXT = [
  "up-business-technology-management",
  "prof-ai-engineering-application-development",
  "research-ai-for-scientific-research",
];
export function ProductManagementAIPage() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const faqs = [
    { q: "Who is this programme for?", a: p.whoShouldApply },
    { q: "What do I need before I start?", a: p.prerequisites },
    { q: "How is it delivered?", a: d.delivery },
    { q: "What does it cost?", a: FEES.text },
    ...d.faqs.filter((x) => !/PhD/.test(x.q)),
  ];
  const [sref, sseen] = useSeen<HTMLDivElement>();
  return (
    <div className="ab p15 sc-noar">
      <Hero />

      <section className="p15-sec is-paper" id="overview">
        <div className="sc-container p15-ov">
          <div>
            <span className="p15-k">Overview</span>
            <h2 className="p15-h2">
              Models are easy to demo. <em>Products are hard to ship.</em>
            </h2>
            {p.overview.map((o) => (
              <p key={o} className="p15-ov__p">
                {o}
              </p>
            ))}
            <p className="p15-ov__why">{p.whyNow}</p>
          </div>
          <ul className="p15-areas">
            {p.areas.map((x, i) => (
              <li key={x} style={{ ["--i" as string]: i }}>
                <span>{pad(i + 1)}</span>
                {x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="p15-sec is-ink" id="curriculum">
        <div className="sc-container">
          <div className="p15-head">
            <div>
              <span className="p15-k is-light">Curriculum</span>
              <h2 className="p15-h2 is-light">
                The product lifecycle, <em>one module at a time.</em>
              </h2>
            </div>
            <p className="is-light">Five modules, in the order a product actually gets built.</p>
          </div>
          <Lifecycle />
        </div>
      </section>

      <section className="p15-sec is-mint" id="metrics">
        <div className="sc-container">
          <div className="p15-head">
            <div>
              <span className="p15-k">Try it · {p.modules[1].title}</span>
              <h2 className="p15-h2">
                Which lever <em>moves the north star?</em>
              </h2>
            </div>
            <p>
              A product metric is a tree. Spend a quarter’s improvement budget and watch the root.
            </p>
          </div>
          <MetricTree />
        </div>
      </section>

      <section className="p15-sec is-sun" id="threshold">
        <div className="sc-container">
          <div className="p15-head">
            <div>
              <span className="p15-k">Try it · {p.signature[1].title}</span>
              <h2 className="p15-h2">
                When should the AI <em>answer on its own?</em>
              </h2>
            </div>
            <p>
              Forty support tickets, each with the model’s confidence. Set the bar and see the
              trade-off between automation and mistakes.
            </p>
          </div>
          <Threshold />
        </div>
      </section>

      <section className="p15-sec is-paper" id="experiences">
        <div className="sc-container">
          <div className="p15-head">
            <div>
              <span className="p15-k">Signature experiences</span>
              <h2 className="p15-h2">
                Real users, real specs, <em>real reviews.</em>
              </h2>
            </div>
            <p>{d.appliedLearning}</p>
          </div>
          <div ref={sref} className={`p15-sig${sseen ? " is-in" : ""}`}>
            {p.signature.map((s, i) => (
              <article key={s.title} className={`c${i}`} style={{ ["--i" as string]: i }}>
                <span>{pad(i + 1)}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <div className="p15-tools">
            <span className="p15-k">The product stack</span>
            <ul>
              {p.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="p15-sec is-ink" id="capstone">
        <div className="sc-container">
          <Capstone />
        </div>
      </section>

      <section className="p15-sec is-paper" id="outcomes">
        <div className="sc-container">
          <div className="p15-head">
            <div>
              <span className="p15-k">Outcomes</span>
              <h2 className="p15-h2">
                What you can <em>lead afterwards.</em>
              </h2>
            </div>
          </div>
          <ul className="p15-out">
            {p.outcomes.map((o, i) => (
              <li key={o} style={{ ["--i" as string]: i }}>
                <span>
                  <Check aria-hidden />
                </span>
                <b>{o}</b>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="p15-sec is-mint" id="formats">
        <div className="sc-container">
          <div className="p15-head">
            <div>
              <span className="p15-k">Formats & fees</span>
              <h2 className="p15-h2">
                Four months, <em>or the full year.</em>
              </h2>
            </div>
            <p>{d.eligibility}</p>
          </div>
          <div className="p15-fmt">
            {formatsFor(p).map((f, i) => (
              <article key={f.id} style={{ ["--i" as string]: i }}>
                <small>Format {pad(i + 1)}</small>
                <h3>{f.name}</h3>
                <b>{f.duration}</b>
                <p>{f.description}</p>
                <Price fee={f.fee} founding={f.founding} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="p15-sec is-ink" id="careers">
        <div className="sc-container">
          <div className="p15-head">
            <div>
              <span className="p15-k is-light">Where it leads</span>
              <h2 className="p15-h2 is-light">
                The roles <em>that decide what ships.</em>
              </h2>
            </div>
            <p className="is-light">
              Outcomes depend on your experience and employer; none are guaranteed.
            </p>
          </div>
          <div className="p15-car">
            {p.careers.map((c, i) => (
              <div key={c} style={{ ["--i" as string]: i }}>
                <span>{pad(i + 1)}</span>
                <b>{c}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="p15-sec is-paper" id="faq">
        <div className="sc-container p15-faq">
          <div>
            <span className="p15-k">Questions</span>
            <h2 className="p15-h2">
              Frequently <em>asked.</em>
            </h2>
            <p className="p15-disc">{DISCLOSURE.short}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="p15-sec is-ink" id="apply">
        <div className="sc-container p15-apply">
          <div>
            <span className="p15-k is-light">Apply · founding cohort</span>
            <h2 className="p15-h2 is-light">
              Lead your first <em>AI product.</em>
            </h2>
            <p className="p15-apply__lead">
              Applications are open for the founding cohort starting 1 January 2027: ₹4,999 for 4
              months or ₹14,999 for 12 months.
            </p>
          </div>
          <div className="p15-form">
            <AdmissionsEnquiryForm programme={p.slug} />
          </div>
        </div>
      </section>

      <section className="p15-sec is-paper" id="next">
        <div className="sc-container">
          <div className="p15-head">
            <div>
              <span className="p15-k">Keep exploring</span>
              <h2 className="p15-h2">
                Related <em>programmes.</em>
              </h2>
            </div>
          </div>
          <div className="p15-next">
            {NEXT.map((s) => {
              const r = programmeBySlug(s)!;
              return (
                <SLink key={s} href={`/school/programmes/${s}`} className="p15-nx">
                  <img src={photo(r)} alt="" loading="lazy" />
                  <b>{r.title}</b>
                  <ArrowUpRight aria-hidden />
                </SLink>
              );
            })}
          </div>
          <div className="p15-fb">
            <PageFeedback id={`programme:${p.slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}
