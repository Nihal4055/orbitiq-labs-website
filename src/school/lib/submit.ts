/**
 * Form submission. Every form is delivered by email to admissions@orbitiqlabs.space
 * through FormSubmit (https://formsubmit.co), with no backend to run.
 * Set VITE_SCHOOL_FORMS_ENDPOINT to send to a CRM instead (JSON POST).
 * The first submission sends a one-time activation email to the inbox; click it once.
 */
export const ADMISSIONS_EMAIL = "admissions@orbitiqlabs.space";
export type FormKind =
  | "admissions-enquiry"
  | "contact"
  | "enterprise-enquiry"
  | "newsletter"
  | "mentor-interest"
  | "brochure-download";

export type SubmitResult =
  { ok: true } | { ok: false; reason: "not-configured" | "network" | "server"; message?: string };

const env = (import.meta as unknown as { env: Record<string, string | undefined> }).env ?? {};

const FORMSUBMIT = `https://formsubmit.co/ajax/${ADMISSIONS_EMAIL}`;
const SUBJECT: Record<FormKind, string> = {
  "admissions-enquiry": "New admissions application",
  contact: "New contact message",
  "enterprise-enquiry": "New enterprise enquiry",
  newsletter: "New Frontier Signals subscriber",
  "mentor-interest": "New mentor / faculty interest",
  "brochure-download": "Brochure downloaded",
};
function endpointFor(kind: FormKind) {
  if (kind === "newsletter" && env.VITE_SCHOOL_NEWSLETTER_ENDPOINT)
    return { url: env.VITE_SCHOOL_NEWSLETTER_ENDPOINT, custom: true };
  if (env.VITE_SCHOOL_FORMS_ENDPOINT) return { url: env.VITE_SCHOOL_FORMS_ENDPOINT, custom: true };
  return { url: FORMSUBMIT, custom: false };
}

export async function submitForm(
  kind: FormKind,
  data: Record<string, string | boolean>,
): Promise<SubmitResult> {
  const { url, custom } = endpointFor(kind);
  const submittedAt = new Date().toISOString();
  const body = custom
    ? { kind, data, submittedAt, source: "orbitiq-school-web" }
    : {
        ...Object.fromEntries(Object.entries(data).map(([k, v]) => [k, String(v)])),
        form: kind,
        submittedAt,
        page: typeof location !== "undefined" ? location.href : "",
        _subject: `${SUBJECT[kind]} · OrbitIQ School`,
        _template: "table",
        _captcha: "false",
      };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok)
      return { ok: false, reason: "server", message: `The server responded with ${res.status}.` };
    return { ok: true };
  } catch {
    return { ok: false, reason: "network" };
  }
}

export function mailtoFallback(subject: string, data: Record<string, string | boolean>) {
  const body = Object.entries(data)
    .filter(([, v]) => v !== "" && v !== false)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  return `mailto:${ADMISSIONS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
