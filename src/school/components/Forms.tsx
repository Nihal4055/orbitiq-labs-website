import { useId, useRef, useState, type FormEvent } from "react";
import { SakugaButton, SakugaCheckbox, SakugaInput, type SakugaButtonHandle } from "./Sakuga";
import { sakugaToast } from "../lib/sakuga";
import { mailtoFallback, submitForm, type FormKind, type SubmitResult } from "../lib/submit";
import { DIVISIONS } from "../content/divisions";
import { PROGRAMMES } from "../content/programmes";

export interface FieldDef {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select" | "checkbox";
  required?: boolean;
  options?: { value: string; label: string; group?: string }[];
  placeholder?: string;
  autoComplete?: string;
  half?: boolean;
  validate?: (v: string) => string | null;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(f: FieldDef, raw: string | boolean): string | null {
  if (f.type === "checkbox")
    return f.required && raw !== true ? "Please confirm to continue." : null;
  const v = String(raw ?? "").trim();
  if (f.required && !v) return `${f.label} is required.`;
  if (v && f.type === "email" && !EMAIL_RE.test(v)) return "Enter a valid email address.";
  if (v && f.type === "tel" && !/^[+()\d\s-]{7,20}$/.test(v)) return "Enter a valid phone number.";
  if (v.length > 4000) return "Please shorten this answer.";
  return f.validate ? f.validate(v) : null;
}

/**
 * Generic validated form. Submission goes through `submitForm`; when no
 * backend is configured the user is told so and offered an email fallback.
 */
export function SchoolForm({
  kind,
  fields,
  submitLabel,
  subject,
  initial = {},
}: {
  kind: FormKind;
  fields: FieldDef[];
  submitLabel: string;
  subject: string;
  initial?: Record<string, string>;
}) {
  const uid = useId();
  const [values, setValues] = useState<Record<string, string | boolean>>(() =>
    Object.fromEntries(
      fields.map((f) => [f.name, f.type === "checkbox" ? false : (initial[f.name] ?? "")]),
    ),
  );
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const btnRef = useRef<SakugaButtonHandle>(null);

  const set = (name: string, v: string | boolean) => {
    setValues((s) => ({ ...s, [name]: v }));
    if (errors[name]) {
      const f = fields.find((x) => x.name === name)!;
      setErrors((e) => ({ ...e, [name]: validateField(f, v) }));
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = Object.fromEntries(fields.map((f) => [f.name, validateField(f, values[f.name])]));
    setErrors(next);
    const firstBad = fields.find((f) => next[f.name]);
    if (firstBad) {
      document.getElementById(`${uid}-${firstBad.name}`)?.focus();
      return;
    }
    setPending(true);
    setResult(null);
    const r = await submitForm(kind, values);
    setPending(false);
    setResult(r);
    if (r.ok) {
      btnRef.current?.done(); // check lands only when it really worked
      sakugaToast("Submitted. Thank you.");
    }
  };

  // Group fields into rows: consecutive `half` fields pair up.
  const rows: FieldDef[][] = [];
  fields.forEach((f) => {
    const last = rows[rows.length - 1];
    if (f.half && last && last.length === 1 && last[0].half) last.push(f);
    else rows.push([f]);
  });

  return (
    <form className="sc-form" noValidate onSubmit={onSubmit}>
      {rows.map((row, i) => (
        <div key={i} className={row.length > 1 ? "sc-form__row" : undefined}>
          {row.map((f) => (
            <Field
              key={f.name}
              f={f}
              id={`${uid}-${f.name}`}
              value={values[f.name]}
              error={errors[f.name]}
              onChange={(v) => set(f.name, v)}
            />
          ))}
        </div>
      ))}

      <div>
        <SakugaButton ref={btnRef} type="submit" disabled={pending}>
          {pending ? "Sending…" : submitLabel}
        </SakugaButton>
      </div>

      <div aria-live="polite">
        {result?.ok ? (
          <div className="sc-form__result sc-form__result--ok">
            Thank you. Your submission has been received.
          </div>
        ) : result && !result.ok ? (
          <div className="sc-form__result">
            {result.reason === "not-configured" ? (
              <>
                <strong>We couldn’t send this online just now.</strong> To reach admissions straight away,{" "}
                <a href={mailtoFallback(subject, values)}>email admissions@orbitiqlabs.space</a> with
                the information above.
              </>
            ) : (
              <>
                We could not send your submission{result.message ? ` (${result.message})` : ""}.
                Please try again, or{" "}
                <a href={mailtoFallback(subject, values)}>email admissions@orbitiqlabs.space</a>.
              </>
            )}
          </div>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  f,
  id,
  value,
  error,
  onChange,
}: {
  f: FieldDef;
  id: string;
  value: string | boolean;
  error?: string | null;
  onChange: (v: string | boolean) => void;
}) {
  const errId = `${id}-err`;
  const common = {
    id,
    name: f.name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errId : undefined,
    required: f.required,
  };
  if (f.type === "checkbox") {
    return (
      <div className="sc-field">
        <SakugaCheckbox
          id={id}
          name={f.name}
          checked={value === true}
          onChange={(v) => onChange(v)}
          invalid={Boolean(error)}
          describedBy={error ? errId : undefined}
        >
          {f.label}
        </SakugaCheckbox>
        {error ? (
          <span id={errId} className="sc-error">
            {error}
          </span>
        ) : null}
      </div>
    );
  }
  const groups = f.options
    ? Array.from(new Set(f.options.map((o) => o.group).filter(Boolean)))
    : [];
  return (
    <div className="sc-field">
      <label htmlFor={id}>
        {f.label}
        {f.required ? <span aria-hidden> *</span> : null}
      </label>
      {f.type === "textarea" ? (
        <textarea
          className="sc-textarea"
          {...common}
          value={String(value)}
          placeholder={f.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : f.type === "select" ? (
        <select
          className="sc-select"
          {...common}
          value={String(value)}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">Select…</option>
          {groups.length
            ? groups.map((g) => (
                <optgroup key={g} label={g}>
                  {f
                    .options!.filter((o) => o.group === g)
                    .map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                </optgroup>
              ))
            : f.options!.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
        </select>
      ) : (
        <SakugaInput
          id={id}
          name={f.name}
          type={(f.type as "text" | "email" | "tel") ?? "text"}
          label={f.label}
          value={String(value)}
          placeholder={f.placeholder}
          autoComplete={f.autoComplete}
          invalid={Boolean(error)}
          onChange={(v) => onChange(v)}
        />
      )}
      {error ? (
        <span id={errId} className="sc-error">
          {error}
        </span>
      ) : null}
    </div>
  );
}

/* ───────────────────────── Preset forms ───────────────────────── */

const PROGRAMME_OPTIONS = PROGRAMMES.map((p) => ({
  value: p.slug,
  label: p.title,
  group: DIVISIONS.find((d) => d.slug === p.division)!.shortName,
}));

const CONSENT: FieldDef = {
  name: "consent",
  type: "checkbox",
  required: true,
  label:
    "I agree that OrbitIQ Labs may contact me about this enquiry and process my details for that purpose.",
};

export function AdmissionsEnquiryForm({ programme }: { programme?: string }) {
  return (
    <SchoolForm
      kind="admissions-enquiry"
      subject="Admissions enquiry — OrbitIQ School"
      submitLabel="Submit application"
      initial={programme ? { programme } : {}}
      fields={[
        { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
        {
          name: "email",
          label: "Email",
          type: "email",
          required: true,
          autoComplete: "email",
          half: true,
        },
        { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel", half: true },
        {
          name: "stage",
          label: "Current stage",
          type: "select",
          required: true,
          half: true,
          options: [
            { value: "school", label: "School learner" },
            { value: "pu", label: "PU / Class 11–12 / school graduate" },
            { value: "ug", label: "Undergraduate" },
            { value: "pg", label: "Graduate / Postgraduate" },
            { value: "professional", label: "Working professional" },
            { value: "researcher", label: "Doctoral / research" },
            { value: "parent", label: "Parent or guardian" },
          ],
        },
        {
          name: "programme",
          label: "Programme of interest",
          type: "select",
          required: true,
          options: PROGRAMME_OPTIONS,
        },
        {
          name: "background",
          label: "Academic background",
          placeholder: "e.g. BSc Biotechnology, 2nd year",
        },
        { name: "message", label: "Anything you would like us to know?", type: "textarea" },
        CONSENT,
      ]}
    />
  );
}

export function ContactForm() {
  return (
    <SchoolForm
      kind="contact"
      subject="Contact — OrbitIQ School"
      submitLabel="Send message"
      fields={[
        { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
        {
          name: "email",
          label: "Email",
          type: "email",
          required: true,
          autoComplete: "email",
          half: true,
        },
        {
          name: "topic",
          label: "Topic",
          type: "select",
          required: true,
          options: [
            { value: "admissions", label: "Admissions" },
            { value: "enterprise", label: "Enterprise & organisations" },
            { value: "research", label: "Research & conferences" },
            { value: "media", label: "News & media" },
            { value: "mentor", label: "Teaching or mentoring" },
            { value: "other", label: "Something else" },
          ],
        },
        { name: "message", label: "Message", type: "textarea", required: true },
        CONSENT,
      ]}
    />
  );
}

export function EnterpriseEnquiryForm() {
  return (
    <SchoolForm
      kind="enterprise-enquiry"
      subject="Enterprise enquiry — OrbitIQ Executive & Enterprise Academy"
      submitLabel="Start a conversation"
      fields={[
        { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
        {
          name: "email",
          label: "Work email",
          type: "email",
          required: true,
          autoComplete: "email",
          half: true,
        },
        {
          name: "organisation",
          label: "Organisation",
          required: true,
          autoComplete: "organization",
          half: true,
        },
        { name: "role", label: "Role", half: true },
        {
          name: "interest",
          label: "Area of interest",
          type: "select",
          required: true,
          options: [
            { value: "leadership", label: "AI leadership & transformation" },
            { value: "business", label: "AI for business & management" },
            { value: "engineering", label: "AI engineering for technical teams" },
            { value: "data", label: "Data analytics & decision intelligence" },
            { value: "scientific", label: "Scientific AI for R&D" },
            { value: "responsible", label: "Responsible AI & governance" },
            { value: "custom", label: "Customised programme" },
            { value: "partnership", label: "Institutional partnership" },
          ],
        },
        {
          name: "size",
          label: "Approximate number of participants",
          type: "select",
          options: [
            { value: "1-10", label: "1–10" },
            { value: "11-50", label: "11–50" },
            { value: "51-200", label: "51–200" },
            { value: "200+", label: "More than 200" },
          ],
        },
        {
          name: "message",
          label: "What would you like your teams to be able to do?",
          type: "textarea",
          required: true,
        },
        CONSENT,
      ]}
    />
  );
}

export function MentorInterestForm() {
  return (
    <SchoolForm
      kind="mentor-interest"
      subject="Mentor / faculty interest — OrbitIQ School"
      submitLabel="Express interest"
      fields={[
        { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
        {
          name: "email",
          label: "Email",
          type: "email",
          required: true,
          autoComplete: "email",
          half: true,
        },
        { name: "expertise", label: "Area of expertise", required: true },
        {
          name: "profile",
          label: "Profile link (LinkedIn, Google Scholar, website)",
          placeholder: "https://",
        },
        { name: "message", label: "How would you like to contribute?", type: "textarea" },
        CONSENT,
      ]}
    />
  );
}

export function NewsletterForm({ compact }: { compact?: boolean }) {
  const uid = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [pending, setPending] = useState(false);
  const nlRef = useRef<SakugaButtonHandle>(null);
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setError(null);
    setPending(true);
    const r = await submitForm("newsletter", { email: email.trim(), list: "frontier-signals" });
    setPending(false);
    setResult(r);
    if (r.ok) {
      nlRef.current?.done();
      sakugaToast("Subscribed to Frontier Signals.");
    }
  };
  return (
    <form noValidate onSubmit={onSubmit} aria-label="Subscribe to Frontier Signals">
      <div className="sc-inline-form">
        <label htmlFor={uid} className="sc-visually-hidden">
          Email address
        </label>
        <SakugaInput
          id={uid}
          name="email"
          type="email"
          label="Email address"
          placeholder="Your email address"
          autoComplete="email"
          value={email}
          invalid={Boolean(error)}
          onChange={setEmail}
        />
        <SakugaButton
          ref={nlRef}
          type="submit"
          variant={compact ? "secondary" : undefined}
          disabled={pending}
        >
          {pending ? "Subscribing…" : "Subscribe"}
        </SakugaButton>
      </div>
      <div aria-live="polite" style={{ marginTop: "0.75rem" }}>
        {error ? (
          <span id={`${uid}-err`} className="sc-error">
            {error}
          </span>
        ) : result?.ok ? (
          <span className="sc-small">
            Thank you. Please check your inbox to confirm your subscription.
          </span>
        ) : result && !result.ok ? (
          <span className="sc-small">
            {result.reason === "not-configured"
              ? "We couldn’t save your address just now. Email admissions@orbitiqlabs.space and we’ll add you to Frontier Signals."
              : "We could not subscribe you just now. Please try again later."}
          </span>
        ) : null}
      </div>
    </form>
  );
}
