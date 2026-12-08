import { useState, type FormEvent } from "react";
import { COMPANY, PROJECTS, wa } from "../data/projects";
import { Btn } from "../motion/kit";
import { sendLead } from "./lead";

/** One lead form for site visits, shortlists and brochures. Sends to sales@ and offers WhatsApp. */
export function LeadForm({
  kind = "Site visit request",
  project,
  extra,
  cta = "Book my site visit",
  dark,
  onDone,
}: {
  kind?: string;
  project?: string;
  extra?: Record<string, string>;
  cta?: string;
  dark?: boolean;
  onDone?: () => void;
}) {
  const [v, setV] = useState({ name: "", phone: "", email: "", project: project ?? "", when: "This weekend" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((x) => ({ ...x, [k]: e.target.value }));
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (v.name.trim().length < 2) er.name = "Your name, please.";
    if (v.phone.replace(/\D/g, "").length < 10) er.phone = "A 10-digit mobile number.";
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) er.email = "Check the email.";
    setErr(er);
    if (Object.keys(er).length) return;
    setState("sending");
    await sendLead(kind, { ...v, ...extra });
    setState("done");
    onDone?.();
  };
  if (state === "done")
    return (
      <div className={`lf is-done${dark ? " is-dark" : ""}`} role="status">
        <svg className="lf__seal" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path pathLength={1} d="M8 60V30a24 24 0 0 1 48 0v30" />
          <path pathLength={1} d="M22 38l7 7 14-15" />
        </svg>
        <b>Thank you, {v.name.split(" ")[0]}.</b>
        <p>The sales team will call {v.phone}, usually within a working day.</p>
        <a className="btn is-laterite is-sm" href={wa(`Hi, I’m ${v.name}. I just sent a ${kind.toLowerCase()} for ${v.project || "a Bhandary project"}.`)} target="_blank" rel="noreferrer">
          <Btn>Continue on WhatsApp</Btn>
        </a>
      </div>
    );
  return (
    <form className={`lf${dark ? " is-dark" : ""}`} onSubmit={submit} noValidate>
      <label className={err.name ? "is-err" : ""}>
        <span>Your name</span>
        <input value={v.name} onChange={set("name")} autoComplete="name" />
        {err.name ? <small>{err.name}</small> : null}
      </label>
      <label className={err.phone ? "is-err" : ""}>
        <span>Mobile</span>
        <input value={v.phone} onChange={set("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" />
        {err.phone ? <small>{err.phone}</small> : null}
      </label>
      <label className={err.email ? "is-err" : ""}>
        <span>Email, if you like</span>
        <input value={v.email} onChange={set("email")} type="email" autoComplete="email" />
        {err.email ? <small>{err.email}</small> : null}
      </label>
      {!project ? (
        <label>
          <span>Project</span>
          <select value={v.project} onChange={set("project")}>
            <option value="">Not sure yet</option>
            {PROJECTS.map((p) => (
              <option key={p.slug}>{p.name}</option>
            ))}
          </select>
        </label>
      ) : (
        <label>
          <span>When suits you</span>
          <select value={v.when} onChange={set("when")}>
            <option>This weekend</option>
            <option>On a weekday</option>
            <option>Just call me back</option>
          </select>
        </label>
      )}
      <button className={`btn ${dark ? "is-lime" : "is-laterite"}`} type="submit" disabled={state === "sending"}>
        <Btn>{state === "sending" ? "Sending…" : cta}</Btn>
      </button>
      <p className="lf__fine">One call back from {COMPANY.name}. No mailing list.</p>
    </form>
  );
}
