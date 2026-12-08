import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { COMPANY, PROJECTS, inr, projectBySlug, tel, wa } from "../../data/projects";
import { Icon } from "../../motion/kit";
import { sendLead } from "../lead";
import { Character, type Mood } from "./Character";
import { emiOf, freshMemory, parseCards, respond, type Card, type Memory, type Msg } from "./engine";

const KEY = "arjun:v2";
const OPENERS: Record<string, string> = {
  "/": "Namaskara! I'm Arjun. Looking for a home in Mangalore? Tell me what matters to you and I'll find the right floor.",
  "/projects": "Comparing all five? Tell me your budget and I'll shortlist two for you.",
  "/find": "Moving the sliders? I can explain anything here, or just tell me your budget in your own words.",
  default: "Hi, I'm Arjun. Ask me anything about this project: price, plans, EMI, possession, or a visit.",
};
const catalogue = () =>
  PROJECTS.map(
    (p) =>
      `${p.name} (slug ${p.slug}) · ${p.area} · ${p.status} · ${p.kind} · ${p.tagline} ${p.blurb} Units: ${p.units
        .map((u) => `${u.type} ${u.sqft} sqft ${inr(u.price)}`)
        .join("; ")}. Amenities: ${p.amenities.join(", ")}. Near: ${p.near.join(", ")}. RERA ${p.rera}.`,
  ).join("\n");

type Shown = Msg & { id: number; shown: number };

export function Arjun() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [peek, setPeek] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [msgs, setMsgs] = useState<Shown[]>([]);
  const [mem, setMem] = useState<Memory>(freshMemory);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [ai, setAi] = useState(false);
  const [speaking, setSpeaking] = useState("");
  const [mood, setMood] = useState<Mood>("happy");
  const [wave, setWave] = useState(false);
  const idRef = useRef(1);
  const queue = useRef<Msg[]>([]);
  const typingRef = useRef(false);
  const list = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const memRef = useRef(mem);
  memRef.current = mem;
  const dismissed = useRef(0);
  const lastPeek = useRef(0);
  const project = pathname.startsWith("/projects/") ? projectBySlug(pathname.split("/")[2] ?? "") : undefined;

  /* restore */
  useEffect(() => {
    try {
      const s = JSON.parse(sessionStorage.getItem(KEY) || "null");
      if (s?.msgs?.length) {
        setMsgs(s.msgs.map((m: Msg, i: number) => ({ ...m, id: i + 1, shown: m.text.length })));
        idRef.current = s.msgs.length + 1;
        setMem(s.mem);
      }
    } catch {
      /* fresh start */
    }
    fetch("/api/arjun")
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => setAi(!!j?.ai))
      .catch(() => setAi(false));
    const t = window.setTimeout(() => setReady(true), 3400);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!msgs.length) return;
    sessionStorage.setItem(KEY, JSON.stringify({ msgs: msgs.map(({ id: _i, shown: _s, ...m }) => m), mem }));
  }, [msgs, mem]);

  /* typewriter: one Arjun message at a time, mouth follows the letters */
  const pump = useCallback(() => {
    if (typingRef.current) return;
    const next = queue.current.shift();
    if (!next) {
      setSpeaking("");
      return;
    }
    typingRef.current = true;
    const id = idRef.current++;
    setMood(next.mood ?? "happy");
    setMsgs((m) => [...m, { ...next, id, shown: 0 }]);
    let i = 0;
    const step = Math.max(14, Math.min(30, 1600 / next.text.length));
    const tick = () => {
      i = Math.min(next.text.length, i + (next.text.length > 160 ? 2 : 1));
      setSpeaking(next.text[i - 1] ?? "");
      setMsgs((m) => m.map((x) => (x.id === id ? { ...x, shown: i } : x)));
      if (i < next.text.length) window.setTimeout(tick, step + (/[.,!?]/.test(next.text[i - 1]) ? 120 : 0));
      else {
        typingRef.current = false;
        setSpeaking("");
        window.setTimeout(pump, 260);
      }
    };
    tick();
  }, []);
  const arjunSays = useCallback(
    (ms: Msg[]) => {
      queue.current.push(...ms);
      pump();
    },
    [pump],
  );

  /* open from anywhere */
  const openDesk = useCallback(
    (prompt?: string) => {
      setOpen(true);
      setPeek(null);
      setWave(true);
      window.setTimeout(() => setWave(false), 1600);
      if (!msgs.length && !queue.current.length && !prompt)
        arjunSays([
          {
            from: "arjun",
            text: project ? `Namaskara! You're looking at ${project.name}. ${OPENERS.default.replace("Hi, I'm Arjun. ", "")}` : OPENERS[pathname] ?? OPENERS.default,
            chips: project ? ["What's the price?", "Show me the plan", "EMI for this", "Book a visit"] : ["I'm looking for a 2 BHK", "Something with a sea view", "Ready to move in", "Show all projects"],
            mood: "excited",
          },
        ]);
      if (prompt) window.setTimeout(() => send(prompt), 250);
      window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 500);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [msgs.length, pathname, project],
  );
  useEffect(() => {
    const on = (e: Event) => openDesk((e as CustomEvent).detail?.prompt);
    window.addEventListener("arjun:open", on);
    return () => window.removeEventListener("arjun:open", on);
  }, [openDesk]);
  useEffect(() => {
    document.documentElement.classList.toggle("desk-open", open);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  /* scroll chat to the end */
  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, thinking]);

  /* contextual peeks: sections carry data-arjun lines */
  useEffect(() => {
    if (!ready || open) return;
    const first = window.setTimeout(() => {
      if (Date.now() - dismissed.current > 30000 && !lastPeek.current) {
        lastPeek.current = Date.now();
        setPeek(project ? `Need anything on ${project.short}? Price, plans or a visit, just ask.` : "Are you in doubt? I can help you out. Tell me what you're looking for.");
      }
    }, pathname === "/" ? 6000 : 4500);
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!e.isIntersecting) continue;
          const line = (e.target as HTMLElement).dataset.arjun;
          if (!line) continue;
          if (Date.now() - lastPeek.current < (window.innerWidth < 640 ? 55000 : 28000) || Date.now() - dismissed.current < 45000) continue;
          lastPeek.current = Date.now();
          setPeek(line);
        }
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );
    const t = window.setTimeout(() => document.querySelectorAll("[data-arjun]").forEach((el) => io.observe(el)), 800);
    return () => {
      clearTimeout(first);
      clearTimeout(t);
      io.disconnect();
    };
  }, [ready, open, pathname, project]);
  useEffect(() => {
    if (!peek) return;
    setWave(true);
    const w = window.setTimeout(() => setWave(false), 1500);
    const t = window.setTimeout(() => setPeek(null), window.innerWidth < 640 ? 7000 : 10000);
    return () => {
      clearTimeout(t);
      clearTimeout(w);
    };
  }, [peek]);

  /* sending */
  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    setInput("");
    setMsgs((m) => [...m, { from: "you", text, id: idRef.current++, shown: text.length }]);
    setThinking(true);
    setMood("listen");
    const prev = memRef.current;
    const local = respond(text, prev);
    let out = local.out;
    const next = local.mem;
    if (ai) {
      try {
        const history = [...msgs, { from: "you", text }].map((m) => ({ role: m.from === "you" ? "user" : "assistant", content: m.text }));
        const r = await fetch("/api/arjun", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history, catalogue: catalogue() }),
        });
        if (r.ok) {
          const j = (await r.json()) as { text?: string };
          if (j.text) {
            const { text: t2, cards } = parseCards(j.text);
            out = [{ from: "arjun", text: t2, cards, chips: local.out.at(-1)?.chips, mood: local.out[0]?.mood }];
          }
        }
      } catch {
        /* fall back to the built-in engine */
      }
    } else await new Promise((r) => setTimeout(r, 500 + Math.random() * 500));
    if (next.phone && !prev.phone) {
      next.leadSent = true;
      void sendLead("Arjun chat lead", {
        name: next.name ?? "",
        phone: next.phone,
        budget: next.budget ? inr(next.budget) : "",
        bhk: next.bhk ? String(next.bhk) : "",
        purpose: next.purpose ?? "",
        project: next.project ?? "",
        transcript: [...msgs.map((m) => `${m.from}: ${m.text}`), `you: ${text}`].join("\n").slice(-3000),
      });
    }
    setMem(next);
    setThinking(false);
    arjunSays(out);
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void send(input);
  };
  const leadDone = (name: string, phone: string) => {
    setMem((m) => ({ ...m, name: m.name ?? name, phone, leadSent: true }));
    arjunSays([{ from: "arjun", text: `Thank you, ${name.split(" ")[0]}! The team will call ${phone} soon. Anything else while you're here?`, chips: ["Home loan options", "Directions to the office"], mood: "excited" }]);
  };
  const last = msgs.at(-1);
  const chips = !thinking && !typingRef.current && last?.from === "arjun" && last.shown >= last.text.length ? last.chips : undefined;

  return (
    <>
      {/* the launcher: Arjun waiting in a little arch at the corner */}
      <div className={`aj${ready ? " is-ready" : ""}${peek ? " is-peek" : ""}${open ? " is-hidden" : ""}`}>
        {peek ? (
          <div className="aj__line" role="status">
            <button type="button" className="aj__x" aria-label="Not now" onClick={() => ((dismissed.current = Date.now()), setPeek(null))}>
              <Icon name="close" />
            </button>
            <p>{peek}</p>
            <button type="button" className="aj__go" onClick={() => openDesk()}>
              Talk to Arjun <Icon name="right" />
            </button>
          </div>
        ) : null}
        <button type="button" className="aj__btn" aria-label="Talk to Arjun, your Bhandary home advisor" onClick={() => openDesk()} data-cursor="Talk">
          <span className="aj__arch">
            <Character mood={peek ? "excited" : "happy"} waving={wave && !!peek} />
          </span>
          <span className="aj__name">Arjun</span>
        </button>
      </div>

      {/* the desk: a whole conversation, not a menu */}
      <div className={`desk${open ? " is-open" : ""}`} aria-hidden={!open}>
        <button type="button" className="desk__scrim" aria-label="Close" tabIndex={-1} onClick={() => setOpen(false)} />
        <aside className="desk__panel" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Chat with Arjun">
          <header className="desk__head">
            <div className="desk__stage">
              <div className="desk__arch" />
              <Character mood={thinking ? "think" : mood} speaking={speaking} waving={wave} className="desk__char" />
            </div>
            <div className="desk__who">
              <b>Arjun</b>
              <span>Home advisor · Bhandary Builders</span>
              <small>{thinking ? "thinking…" : speaking ? "speaking…" : ai ? "online" : "online · replies instantly"}</small>
            </div>
            <button type="button" className="desk__close" aria-label="Close chat" onClick={() => setOpen(false)}>
              <Icon name="close" />
            </button>
          </header>

          <div ref={list} className="desk__list" aria-live="polite">
            {msgs.map((m) => (
              <div key={m.id} className={`bub is-${m.from}`}>
                <p>
                  {m.text.slice(0, m.shown)}
                  {m.shown < m.text.length ? <span className="bub__caret" /> : null}
                </p>
                {m.cards && m.shown >= m.text.length ? (
                  <div className="bub__cards">
                    {m.cards.map((c, i) => (
                      <CardView key={i} card={c} onLead={leadDone} close={() => setOpen(false)} />
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            {thinking ? (
              <div className="bub is-arjun is-dots" aria-label="Arjun is typing">
                <i />
                <i />
                <i />
              </div>
            ) : null}
          </div>

          <div className="desk__foot">
            {chips?.length ? (
              <div className="desk__chips">
                {chips.map((c) => (
                  <button key={c} type="button" onClick={() => void send(c)}>
                    {c}
                  </button>
                ))}
              </div>
            ) : null}
            <form className="desk__form" onSubmit={onSubmit}>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about budget, bedrooms, EMI, a visit…"
                aria-label="Message Arjun"
                enterKeyHint="send"
              />
              <button type="submit" aria-label="Send" disabled={!input.trim()}>
                <Icon name="arrow" />
              </button>
            </form>
            <small className="desk__fine">Prices are indicative. Arjun is a digital advisor; the sales team confirms everything.</small>
          </div>
        </aside>
      </div>
    </>
  );
}

function CardView({ card, onLead, close }: { card: Card; onLead: (n: string, p: string) => void; close: () => void }) {
  if (card.type === "projects") {
    return (
      <div className="cv-proj">
        {card.slugs.map((s) => {
          const p = projectBySlug(s);
          if (!p) return null;
          const unit = card.units?.find((u) => u.startsWith(s + "|"))?.split("|")[1];
          const u = p.units.find((x) => x.type === unit) ?? p.units[0];
          return (
            <Link key={s} to={`/projects/${p.slug}`} onClick={close}>
              <img src={p.image} alt="" />
              <span>
                <small>{p.area}</small>
                <b>{p.short}</b>
                <em>
                  {unit ? `${u.type} · ` : "from "}
                  {inr(unit ? u.price : Math.min(...p.units.map((x) => x.price)))}
                </em>
              </span>
            </Link>
          );
        })}
      </div>
    );
  }
  if (card.type === "emi") return <EmiCard price={card.price} label={card.label} />;
  if (card.type === "plan") {
    const p = projectBySlug(card.slug);
    if (!p?.plans.length) return null;
    return (
      <Link to={`/projects/${p.slug}#plans`} className="cv-plan" onClick={close}>
        <img src={p.plans[0].src} alt={`${p.name} ${p.plans[0].title}`} />
        <span>
          {p.plans[0].title} · {p.plans[0].note}
        </span>
      </Link>
    );
  }
  if (card.type === "call")
    return (
      <div className="cv-call">
        {COMPANY.phones.map((p) => (
          <a key={p} href={tel(p)}>
            {p}
          </a>
        ))}
        <a href={wa("Hello Bhandary Builders, Arjun sent me.")} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </div>
    );
  return <VisitCard project={card.project} onLead={onLead} />;
}

function EmiCard({ price: p0, label }: { price: number; label: string }) {
  const [price, setPrice] = useState(p0);
  const [down, setDown] = useState(20);
  const [years, setYears] = useState(20);
  const e = emiOf(price, down / 100, 8.5, years);
  const loan = price * (1 - down / 100);
  const share = loan / (e * years * 12);
  return (
    <div className="cv-emi">
      <div className="cv-emi__top">
        <small>{label}</small>
        <b>₹{Math.round(e).toLocaleString("en-IN")}</b>
        <span>a month</span>
      </div>
      <div className="cv-emi__bar" aria-hidden>
        <i style={{ width: `${share * 100}%` }} />
      </div>
      <div className="cv-emi__legend">
        <span>Principal {inr(loan)}</span>
        <span>Interest {inr(e * years * 12 - loan)}</span>
      </div>
      <label>
        Price <b>{inr(price)}</b>
        <input type="range" min={3_000_000} max={100_000_000} step={500_000} value={price} onChange={(ev) => setPrice(+ev.target.value)} />
      </label>
      <label>
        Down payment <b>{down}%</b>
        <input type="range" min={10} max={50} step={5} value={down} onChange={(ev) => setDown(+ev.target.value)} />
      </label>
      <label>
        Tenure <b>{years} yrs</b>
        <input type="range" min={5} max={30} value={years} onChange={(ev) => setYears(+ev.target.value)} />
      </label>
    </div>
  );
}

function VisitCard({ project, onLead }: { project?: string; onLead: (n: string, p: string) => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr("Your name, please.");
    if (phone.replace(/\D/g, "").length < 10) return setErr("A 10-digit mobile number.");
    setErr("");
    setDone(true);
    await sendLead("Site visit (via Arjun)", { name, phone, project: project ?? "" });
    onLead(name, phone);
  };
  if (done) return <div className="cv-visit is-done">Booked. The team will call you.</div>;
  return (
    <form className="cv-visit" onSubmit={submit}>
      <b>Book a site visit{project ? ` · ${project}` : ""}</b>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" />
      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Mobile number" type="tel" inputMode="tel" autoComplete="tel" />
      {err ? <small>{err}</small> : null}
      <button type="submit">Request a call back</button>
    </form>
  );
}
