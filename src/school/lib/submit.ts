/**
 * Form submission integration point.
 *
 * No backend exists yet. Set one of these Vite env vars to connect forms:
 *   VITE_SCHOOL_FORMS_ENDPOINT   – generic JSON POST endpoint (CRM / admissions system)
 *   VITE_SCHOOL_NEWSLETTER_ENDPOINT – newsletter provider endpoint
 *
 * When no endpoint is configured, `submitForm` returns { ok: false, reason: "not-configured" }
 * and the UI explains that online submission is not yet available.
 * It never pretends a submission succeeded.
 */
export type FormKind =
  "admissions-enquiry" | "contact" | "enterprise-enquiry" | "newsletter" | "mentor-interest";

export type SubmitResult =
  { ok: true } | { ok: false; reason: "not-configured" | "network" | "server"; message?: string };

const env = (import.meta as unknown as { env: Record<string, string | undefined> }).env ?? {};

function endpointFor(kind: FormKind) {
  if (kind === "newsletter")
    return env.VITE_SCHOOL_NEWSLETTER_ENDPOINT || env.VITE_SCHOOL_FORMS_ENDPOINT;
  return env.VITE_SCHOOL_FORMS_ENDPOINT;
}

export async function submitForm(
  kind: FormKind,
  data: Record<string, string | boolean>,
): Promise<SubmitResult> {
  const url = endpointFor(kind);
  if (!url) return { ok: false, reason: "not-configured" };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind,
        data,
        submittedAt: new Date().toISOString(),
        source: "orbitiq-school-web",
      }),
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
  return `mailto:support@orbitiqlabs.space?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
