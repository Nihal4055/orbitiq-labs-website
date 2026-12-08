import { COMPANY } from "../data/projects";
/** Sends a lead to the sales inbox through FormSubmit (activate once from the first email). */
export async function sendLead(kind: string, data: Record<string, string>) {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${COMPANY.email}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...data,
        form: kind,
        page: location.href,
        _subject: `New ${kind} · bhandarybuilders.com`,
        _template: "table",
        _captcha: "false",
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
