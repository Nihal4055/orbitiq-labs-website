import { useState, type FormEvent } from "react";
import { ArrowRight, Download, FileText } from "lucide-react";
import { programmeBySlug, programmesByDivision } from "../content/programmes";
import { slotDoc } from "../content/slots";
import { submitForm } from "../lib/submit";

/**
 * Brochure download for every programme. PDFs live in src/school/assets/slots/:
 * futurelab1-2, frontier_launchpad1-3, grad1-4, r&d1-3 — numbered in catalogue order.
 * Learners leave name, email, phone and latest qualification; the details are emailed
 * to admissions and the PDF downloads straight away. Prefix .br-.
 */
const PREFIX: Record<string, string> = {
  futurelab: "futurelab",
  "frontier-launchpad": "frontier_launchpad",
  "undergraduate-professional": "grad",
  "research-discovery": "r&d",
  "executive-enterprise": "exec",
};
export function brochureFor(slug: string) {
  const p = programmeBySlug(slug);
  if (!p) return undefined;
  const i = programmesByDivision(p.division).findIndex((x) => x.slug === slug);
  return slotDoc(`${PREFIX[p.division]}${i + 1}`);
}
const QUALS = [
  "Class 8–10",
  "Class 11–12 / PU",
  "Diploma",
  "Undergraduate (in progress)",
  "Bachelor’s degree",
  "Master’s degree",
  "Doctorate",
  "Working professional",
];
export function BrochureSection({ slug }: { slug: string }) {
  const p = programmeBySlug(slug);
  const pdf = brochureFor(slug);
  const [v, setV] = useState({ name: "", email: "", phone: "", qualification: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  if (!p || !pdf) return null;
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) =>
    setV((x) => ({ ...x, [k]: e.target.value }));
  const download = () => {
    const a = document.createElement("a");
    a.href = pdf;
    a.download = `${p.title} — OrbitIQ School brochure.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (v.name.trim().length < 2) er.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
      er.email = "Please enter a valid email.";
    if (v.phone.replace(/\D/g, "").length < 10) er.phone = "Please enter a 10-digit phone number.";
    if (!v.qualification) er.qualification = "Please choose your latest qualification.";
    setErr(er);
    if (Object.keys(er).length) return;
    setState("sending");
    // The brochure downloads whether or not the email reaches admissions first.
    await submitForm("brochure-download", { programme: p.title, ...v });
    download();
    setState("done");
  };
  return (
    <section className="br" id="brochure" aria-labelledby="br-h">
      <div className="sc-container br__grid">
        <div className="br__copy">
          <span className="br__k">Programme brochure</span>
          <h2 id="br-h">
            Take the whole programme <em>with you.</em>
          </h2>
          <p>
            Modules, partner projects, formats, fees and the founding-cohort calendar for the{" "}
            <b>{p.title}</b>, in one PDF.
          </p>
          <div className="br__doc" aria-hidden>
            <span className="br__page p3" />
            <span className="br__page p2" />
            <span className="br__page p1">
              <FileText />
              <b>{p.title}</b>
              <small>OrbitIQ School · Brochure</small>
              <i />
              <i />
              <i className="s" />
            </span>
          </div>
        </div>
        <form className="br__form" onSubmit={onSubmit} noValidate>
          {state === "done" ? (
            <div className="br__done" role="status">
              <Download aria-hidden />
              <b>Your brochure is downloading.</b>
              <p>Admissions will be in touch at {v.email}.</p>
              <button type="button" className="sc-btn sc-btn--dark" onClick={download}>
                Download again <Download aria-hidden />
              </button>
            </div>
          ) : (
            <>
              {(
                [
                  ["name", "Full name", "text", "name"],
                  ["email", "Email", "email", "email"],
                  ["phone", "Phone number", "tel", "tel"],
                ] as const
              ).map(([k, label, type, ac]) => (
                <label key={k} className={err[k] ? "is-err" : undefined}>
                  <span>{label}</span>
                  <input
                    type={type}
                    autoComplete={ac}
                    value={v[k]}
                    onChange={set(k)}
                    aria-invalid={Boolean(err[k])}
                  />
                  {err[k] ? <small>{err[k]}</small> : null}
                </label>
              ))}
              <label className={err.qualification ? "is-err" : undefined}>
                <span>Latest educational qualification</span>
                <select value={v.qualification} onChange={set("qualification")}>
                  <option value="">Choose one</option>
                  {QUALS.map((q) => (
                    <option key={q}>{q}</option>
                  ))}
                </select>
                {err.qualification ? <small>{err.qualification}</small> : null}
              </label>
              <button
                type="submit"
                className="sc-btn sc-btn--primary"
                disabled={state === "sending"}
              >
                {state === "sending" ? "Preparing…" : "Download brochure"}{" "}
                <ArrowRight aria-hidden />
              </button>
              <p className="br__fine">
                We use these details only to send programme and admissions information.
              </p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
