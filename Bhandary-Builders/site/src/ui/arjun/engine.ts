import { COMPANY, PROJECTS, inr, type Project, type Unit } from "../../data/projects";
import type { Mood } from "./Character";

/**
 * Arjun's own conversation engine. It runs in the browser on the project catalogue, so the
 * site works with no AI key. It keeps a memory of what the visitor has said (budget, BHK,
 * purpose, area, must-haves, name, phone), answers the question in front of it, and asks for
 * the one thing it still needs. If /api/arjun is configured with an LLM it takes over the
 * wording, and this engine stays as the fallback.
 */
export type Card =
  | { type: "projects"; slugs: string[]; units?: string[] }
  | { type: "emi"; price: number; label: string }
  | { type: "plan"; slug: string }
  | { type: "visit"; project?: string }
  | { type: "call" };
export interface Msg {
  from: "arjun" | "you";
  text: string;
  cards?: Card[];
  chips?: string[];
  mood?: Mood;
}
export interface Memory {
  budget?: number;
  bhk?: number;
  purpose?: "live" | "invest" | "business";
  area?: string;
  wants: string[];
  project?: string;
  name?: string;
  phone?: string;
  turns: number;
  asked: string[];
  leadSent?: boolean;
  /** The home Arjun last recommended. */
  pick?: { slug: string; type: string; price: number };
}
export const freshMemory = (): Memory => ({ wants: [], turns: 0, asked: [] });

const pick = <T,>(xs: T[], seed: number) => xs[Math.abs(seed) % xs.length];
const from = (p: Project) => Math.min(...p.units.map((u) => u.price));
export const emiOf = (price: number, down = 0.2, rate = 8.5, years = 20) => {
  const loan = price * (1 - down);
  const r = rate / 1200;
  const n = years * 12;
  return (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
};
const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/* ─── understanding ─── */
const AREAS: Record<string, string> = {
  bejai: "bhandary-canyon",
  kadri: "bhandary-park-inn",
  kambala: "bhandary-vertica",
  alake: "bhandary-iniha-business-centre",
  kudroli: "bhandary-iniha-business-centre",
  dattanagar: "patla-garden",
  dattanagara: "patla-garden",
  "george martis": "bhandary-park-inn",
};
const PROJECT_WORDS: [RegExp, string][] = [
  [/vertica|villament|one home (on|per) (every )?floor/, "bhandary-vertica"],
  [/canyon/, "bhandary-canyon"],
  [/iniha|business cent/, "bhandary-iniha-business-centre"],
  [/patla|garden/, "patla-garden"],
  [/park.?inn/, "bhandary-park-inn"],
];

export function parseBudget(t: string): number | undefined {
  const s = t.toLowerCase().replace(/,/g, "");
  const m = s.match(/(\d+(?:\.\d+)?)\s*(cr|crore|crores|c\b|l|lakh|lakhs|lac|lacs|k|m|million)?/g);
  if (!m) return;
  let best: number | undefined;
  for (const raw of m) {
    const mm = raw.match(/(\d+(?:\.\d+)?)\s*(\w+)?/);
    if (!mm) continue;
    const n = parseFloat(mm[1]);
    const u = mm[2] ?? "";
    let v = 0;
    if (/^c/.test(u)) v = n * 1e7;
    else if (/^l/.test(u)) v = n * 1e5;
    else if (/^m/.test(u)) v = n * 1e6;
    else if (u === "k") v = n * 1e3;
    else if (n >= 100000) v = n;
    else if (n >= 15 && n <= 999 && /budget|lakh|price|afford|around|under|upto|up to|within|₹|rs/.test(s)) v = n * 1e5;
    if (v >= 1e6 && v <= 5e9) best = Math.max(best ?? 0, v);
  }
  return best;
}

function understand(text: string, mem: Memory) {
  const t = text.toLowerCase();
  const out = { ...mem, wants: [...mem.wants], asked: [...mem.asked] };
  const budget = parseBudget(t);
  if (budget) out.budget = budget;
  const bhk = t.match(/(\d)\s*-?\s*(bhk|bed|bedroom|br\b)/);
  if (bhk) out.bhk = +bhk[1];
  else if (/single bed|one bed/.test(t)) out.bhk = 1;
  else if (/two bed|double bed/.test(t)) out.bhk = 2;
  else if (/three bed/.test(t)) out.bhk = 3;
  if (/shop|office|commercial|business|retail|clinic|showroom/.test(t)) out.purpose = "business";
  else if (/invest|rental|rent out|returns|appreciat/.test(t)) out.purpose = "invest";
  else if (/live|family|stay|move in|own home|parents|kids|children/.test(t)) out.purpose = out.purpose ?? "live";
  for (const [k, slug] of Object.entries(AREAS)) if (t.includes(k)) out.area = slug;
  for (const [re, slug] of PROJECT_WORDS) if (re.test(t)) out.project = slug;
  const W: [RegExp, string][] = [
    [/sea|ocean|beach|view/, "sea"],
    [/ready|move in|immediate|possession now|no wait/, "ready"],
    [/pool|swim/, "pool"],
    [/gym|fitness/, "gym"],
    [/kid|child|play/, "kids"],
    [/privacy|private|no neighbo|luxury|premium/, "privacy"],
    [/school/, "school"],
    [/hospital/, "hospital"],
    [/temple/, "temple"],
    [/highway|nh\b|commute/, "highway"],
  ];
  for (const [re, w] of W) if (re.test(t) && !out.wants.includes(w)) out.wants.push(w);
  const phone = text.replace(/[\s-]/g, "").match(/(\+?91)?([6-9]\d{9})/);
  if (phone) out.phone = phone[2];
  const name = text.match(/(?:my name is|i am|i'm|this is|call me)\s+([A-Za-z][A-Za-z.]+(?:\s[A-Za-z][a-z]+)?)/i);
  if (name && !/looking|interested|from|buying|here|not|planning|a\b|an\b/i.test(name[1])) out.name = name[1].replace(/\b\w/g, (c) => c.toUpperCase());
  return out;
}

/* ─── matching ─── */
export function shortlist(mem: Memory, n = 3) {
  const rows: { p: Project; u: Unit; s: number }[] = [];
  for (const p of PROJECTS)
    for (const u of p.units) {
      if (mem.purpose === "business" ? u.bhk !== 0 : u.bhk === 0 && mem.purpose !== undefined) continue;
      if (!mem.purpose && u.bhk === 0) continue;
      let s = 50;
      if (mem.budget) {
        const r = u.price / mem.budget;
        s += r <= 1 ? 30 - (1 - r) * 22 : r <= 1.1 ? 22 - (r - 1) * 160 : -(r - 1) * 140;
      }
      if (mem.bhk && u.bhk) s += u.bhk === mem.bhk ? 16 : -Math.abs(u.bhk - mem.bhk) * 9;
      if (mem.area && p.slug === mem.area) s += 12;
      if (mem.project && p.slug === mem.project) s += 20;
      const a = p.amenities.join(" ").toLowerCase();
      for (const w of mem.wants) {
        const ok =
          w === "sea" ? p.near.includes("sea") :
          w === "ready" ? p.status === "Ready to occupy" :
          w === "pool" ? a.includes("pool") :
          w === "gym" ? a.includes("gym") :
          w === "kids" ? /kid|children/.test(a) :
          w === "privacy" ? p.kind === "Villament" :
          p.near.includes(w as Project["near"][number]);
        s += ok ? (w === "sea" || w === "ready" ? 12 : 7) : w === "sea" || w === "ready" ? -8 : -4;
      }
      if (mem.purpose === "invest" && p.status === "Ongoing") s += 5;
      rows.push({ p, u, s });
    }
  return rows.sort((a, b) => b.s - a.s).slice(0, n);
}

/* ─── talking ─── */
const ask = (mem: Memory): { key: string; text: string; chips: string[] } | null => {
  const q = (key: string, text: string, chips: string[]) => (mem.asked.includes(key) ? null : { key, text, chips });
  if (!mem.purpose) return q("purpose", "Is this a home for your family, an investment, or a space for your business?", ["A home for my family", "An investment", "A shop or office"]);
  if (!mem.budget) return q("budget", "Roughly what budget are you comfortable with? A range is fine.", ["Under ₹50 L", "₹50 L to ₹1 Cr", "₹1 Cr and above"]);
  if (mem.purpose !== "business" && !mem.bhk) return q("bhk", "How many bedrooms would you like?", ["1 BHK", "2 BHK", "3 BHK", "4 BHK or bigger"]);
  if (!mem.wants.length) return q("wants", "Anything you can't live without? Sea view, ready to move in, a pool, near a school…", ["Sea view", "Ready to move in", "Pool & gym", "Near schools"]);
  return null;
};

function leadAsk(mem: Memory, seed: number): Msg | null {
  if (mem.leadSent) return null;
  if (mem.phone) return null;
  return {
    from: "arjun",
    text: pick(
      [
        `Would you like to see ${mem.project ? PROJECTS.find((p) => p.slug === mem.project)?.short : "these"} in person? Leave your number and I'll have the site team call you to fix a time.`,
        "If you share your mobile number, I'll hold these for you and a person from our team will call. No spam, I promise.",
      ],
      seed,
    ),
    cards: [{ type: "visit", project: mem.project ? PROJECTS.find((p) => p.slug === mem.project)?.name : undefined }],
    mood: "happy",
  };
}

export function respond(text: string, prev: Memory): { mem: Memory; out: Msg[] } {
  const t = text.toLowerCase().trim();
  let mem = understand(text, prev);
  mem.turns++;
  const seed = mem.turns + t.length;
  const out: Msg[] = [];
  const say = (m: Omit<Msg, "from">) => out.push({ from: "arjun", ...m });
  const proj = mem.project ? PROJECTS.find((p) => p.slug === mem.project)! : undefined;
  const mentionedNow = PROJECT_WORDS.some(([re]) => re.test(t));

  // greetings and small talk
  if (/^(hi|hello|hey|hii+|namaste|namaskara|good (morning|afternoon|evening)|yo)\b/.test(t) && t.length < 30) {
    say({
      text: pick(
        [
          "Namaskara! I'm Arjun from Bhandary Builders. I know every floor of our five projects. Are you looking for a home, or just exploring?",
          "Hello! Arjun here. Tell me a little about what you're looking for and I'll find you the right floor in Mangalore.",
        ],
        seed,
      ),
      chips: ["I'm looking for a home", "Show me all projects", "What's the EMI on ₹80 L?"],
      mood: "excited",
    });
    return { mem, out };
  }
  if (/thank|thanks|thx|great|awesome|perfect|super/.test(t) && t.length < 40) {
    say({ text: pick(["Anytime! Shall I book you a visit while you're here?", "My pleasure. Anything else I can check for you?"], seed), chips: ["Book a visit", "Compare projects", "That's all"], mood: "happy" });
    return { mem, out };
  }
  if (/^(bye|that's all|thats all|no thanks|nothing)/.test(t)) {
    say({ text: `Lovely talking to you${mem.name ? `, ${mem.name}` : ""}. I'm right here at the corner of the screen whenever you need me.`, mood: "happy" });
    return { mem, out };
  }
  if (/who are you|are you (a )?(bot|real|human|ai)|your name/.test(t)) {
    say({
      text: "I'm Arjun, Bhandary Builders' digital home advisor. I'm not a person, but everything I tell you comes from our real project details, and when you're ready I hand you over to the sales team who are very much human.",
      chips: ["Find me a home", "Talk to a person"],
      mood: "happy",
    });
    return { mem, out };
  }

  // phone given → send the lead
  if (mem.phone && !prev.phone) {
    mem.leadSent = true;
    say({
      text: `Thank you${mem.name ? `, ${mem.name}` : ""}! I've passed ${mem.phone} to the sales team${proj ? ` for ${proj.name}` : ""}. Expect a call within a working day. Anything else I can check while you wait?`,
      chips: ["What documents do I need?", "Home loan options", "Directions to the office"],
      mood: "excited",
    });
    return { mem, out };
  }

  // specific questions
  if (/talk to (a )?(person|human|someone)|call me|call back|phone number|contact|whatsapp/.test(t)) {
    say({ text: `Of course. You can call ${COMPANY.phones[0]} or ${COMPANY.phones[1]}, or leave your number here and they'll call you.`, cards: [{ type: "call" }, { type: "visit" }], mood: "happy" });
    return { mem, out };
  }
  if (/where|address|office|direction|location of (your|the) office|reach you/.test(t) && !mentionedNow) {
    say({ text: `Our sales office is at ${COMPANY.address.join(" ")} It's right next to the Kadri temple arch. Open all week, 9:30 to 6:30.`, chips: ["Book a visit", "Where is Vertica?"], mood: "happy" });
    return { mem, out };
  }
  if (/rera/.test(t)) {
    const list = proj ? [proj] : PROJECTS;
    say({ text: `Every Bhandary project is RERA registered. ${list.map((p) => `${p.short}: ${p.rera}`).join(" · ")}`, mood: "happy" });
    return { mem, out };
  }
  if (/document|paperwork|kyc|what do i need/.test(t)) {
    say({
      text: "For booking you'll need PAN, Aadhaar, two photos and the booking cheque. For a home loan, banks usually ask for 6 months of salary slips or 2 years of ITR, and bank statements. The team will guide you through each step.",
      chips: ["Home loan options", "Book a visit"],
    });
    return { mem, out };
  }
  if (/loan|bank|finance|emi|monthly|installment|instalment/.test(t)) {
    const price = parseBudget(t) ?? mem.pick?.price ?? (proj ? from(proj) : mem.budget ?? 8_000_000);
    const e = emiOf(price);
    say({
      text: `For ${inr(price)} with 20% down, a 20-year loan at about 8.5% works out to roughly ${rupees(e)} a month. Our projects are approved with the major banks, and the team can line up the loan for you. Drag the numbers below to try your own.`,
      cards: [{ type: "emi", price, label: mem.pick ? `${PROJECTS.find((x) => x.slug === mem.pick!.slug)?.short} ${mem.pick.type}` : proj ? proj.short : inr(price) }],
      chips: ["What can I get for this?", "Book a visit"],
      mood: "think",
    });
    return { mem, out };
  }
  if (/plan|layout|floor ?plan|carpet|super built/.test(t) && proj) {
    if (proj.plans.length) {
      say({ text: `Here's ${proj.short}'s ${proj.plans[0].title.toLowerCase()} plan. Open the project page for every floor, in 2D and 3D where we have it.`, cards: [{ type: "plan", slug: proj.slug }] });
    } else say({ text: `The ${proj.short} plans aren't online yet, but I can have the team send them to you.`, cards: [{ type: "visit", project: proj.name }] });
    return { mem, out };
  }
  if (/amenit|facilit|pool|gym|club|features/.test(t) && proj && mentionedNow) {
    say({ text: `${proj.short} comes with ${proj.amenities.slice(0, 6).join(", ").toLowerCase()}, and more. My favourite? ${proj.amenities[0]}.`, cards: [{ type: "projects", slugs: [proj.slug] }] });
    return { mem, out };
  }
  if (/when|possession|complete|handover|ready by|timeline/.test(t) && proj) {
    say({
      text: proj.status === "Ready to occupy" ? `${proj.short} is finished and ready to move in. You can walk through the exact home you'd buy.` : `${proj.short} is under construction. The team will give you the current RERA timeline and the latest site photos when they call.`,
      chips: ["Book a visit", "What's the price?"],
    });
    return { mem, out };
  }
  if (/discount|offer|negotiat|best price|deal|cheaper/.test(t)) {
    say({ text: "I can't promise a number, but the team does have launch and early-booking offers on the ongoing projects from time to time. Leave your number and I'll ask them to tell you what's on right now.", cards: [{ type: "visit" }], mood: "think" });
    return { mem, out };
  }
  if (/nri|abroad|dubai|gulf|usa|uk\b|overseas/.test(t)) {
    say({ text: "Lots of our buyers are NRIs, especially from the Gulf. We do video walkthroughs, the paperwork can be done with a power of attorney, and NRI home loans are available. Shall I have someone call you at a time that suits your time zone?", cards: [{ type: "visit" }] });
    return { mem, out };
  }
  if (/all projects|show me (all|everything)|what projects|which projects|compare/.test(t)) {
    say({ text: "Five, all in the middle of Mangalore. Two are rising now, three are ready with families living in them.", cards: [{ type: "projects", slugs: PROJECTS.map((p) => p.slug) }], chips: ["Which has a sea view?", "Which is ready to move in?", "Something for ₹60 L"] });
    return { mem, out };
  }
  if (/price|cost|how much|rate|per sq/.test(t) && proj && !mem.budget) {
    say({
      text: `${proj.name} starts from about ${inr(from(proj))} (indicative). ${proj.units.map((u) => `${u.type}, ${u.sqft.toLocaleString("en-IN")} sqft: ${inr(u.price)}`).join(" · ")}.`,
      cards: [{ type: "emi", price: from(proj), label: proj.short }],
      chips: ["Book a visit", "Show me the plan"],
    });
    return { mem, out };
  }
  if (mentionedNow && proj && t.split(" ").length < 7) {
    say({ text: `${proj.name}, ${proj.area}. ${proj.tagline} ${proj.blurb}`, cards: [{ type: "projects", slugs: [proj.slug] }], chips: ["Price?", "Floor plans", "Amenities", "Book a visit"], mood: "excited" });
    return { mem, out };
  }

  // needs-led conversation
  const nothingNew =
    mem.budget === prev.budget && mem.bhk === prev.bhk && mem.purpose === prev.purpose && mem.wants.length === prev.wants.length && mem.area === prev.area;
  if (nothingNew && !/looking|want|need|home|flat|apartment|house|buy|find/.test(t)) {
    say({
      text: pick(
        [
          "I want to get this right for you. Could you tell me your budget, or the area you prefer? I'll take it from there.",
          "Hmm, I'm not sure I followed. I'm best with budgets, bedrooms, areas and anything about our five projects.",
        ],
        seed,
      ),
      chips: ["My budget is ₹70 L", "2 BHK near a school", "Show me all projects"],
      mood: "think",
    });
    return { mem, out };
  }

  const q = ask(mem);
  const got: string[] = [];
  if (mem.budget && mem.budget !== prev.budget) got.push(`around ${inr(mem.budget)}`);
  if (mem.bhk && mem.bhk !== prev.bhk) got.push(`${mem.bhk} BHK`);
  if (mem.purpose && mem.purpose !== prev.purpose)
    got.push(mem.purpose === "business" ? "a business space" : mem.purpose === "invest" ? "an investment" : "a family home");
  const ack = got.length ? pick(["Got it", "Noted", "Lovely", "Perfect"], seed) + `: ${got.join(", ")}. ` : "";

  // enough to recommend?
  const enough = mem.purpose === "business" ? !!mem.budget || mem.asked.includes("budget") : (!!mem.budget && !!mem.bhk) || mem.turns >= 4;
  if (enough) {
    const list = shortlist(mem);
    const top = list[0];
    const over = mem.budget && top && top.u.price > mem.budget * 1.08;
    say({
      text:
        ack +
        (over && top
          ? `Honestly, ${inr(mem.budget!)} is a little tight for that, but these are the closest. ${top.p.short}'s ${top.u.type} at ${inr(top.u.price)} is the nearest fit.`
          : `Here's what I'd show you first. ${top.p.short}'s ${top.u.type}, ${top.u.sqft.toLocaleString("en-IN")} sqft at about ${inr(top.u.price)}, is my top pick${mem.wants.includes("sea") && top.p.near.includes("sea") ? ", and yes, it has the sea view" : ""}.`),
      cards: [{ type: "projects", slugs: [...new Set(list.map((r) => r.p.slug))], units: list.map((r) => `${r.p.slug}|${r.u.type}`) }],
      mood: "excited",
    });
    mem.project = mem.project ?? top.p.slug;
    mem.pick = { slug: top.p.slug, type: top.u.type, price: top.u.price };
    const seaAlt = mem.wants.includes("sea") && !top.p.near.includes("sea") ? list.find((r) => r.p.near.includes("sea")) : undefined;
    if (seaAlt) say({ text: `For the sea view, look at ${seaAlt.p.short}: the ${seaAlt.u.type} is about ${inr(seaAlt.u.price)}.`, mood: "think" });
    if (q && mem.turns < 5) {
      mem.asked.push(q.key);
      say({ text: q.text, chips: q.chips });
    } else {
      const l = leadAsk(mem, seed);
      if (l) out.push(l);
    }
    return { mem, out };
  }
  if (q) {
    mem.asked.push(q.key);
    say({ text: ack + q.text, chips: q.chips, mood: "listen" });
    return { mem, out };
  }
  say({ text: ack + "Tell me a budget and I'll match you to a floor.", chips: ["₹50 L", "₹80 L", "₹1.2 Cr"], mood: "listen" });
  return { mem, out };
}

/** Strips [[card]] tags from LLM text and turns them into cards. */
export function parseCards(text: string): { text: string; cards: Card[] } {
  const cards: Card[] = [];
  const clean = text.replace(/\[\[(\w+)(?::([^\]]+))?\]\]/g, (_m, kind: string, arg = "") => {
    if (kind === "projects") cards.push({ type: "projects", slugs: arg.split(",").map((s: string) => s.trim()).filter((s: string) => PROJECTS.some((p) => p.slug === s)) });
    else if (kind === "emi" && +arg) cards.push({ type: "emi", price: +arg, label: inr(+arg) });
    else if (kind === "plan") cards.push({ type: "plan", slug: arg.trim() });
    else if (kind === "visit") cards.push({ type: "visit", project: arg || undefined });
    else if (kind === "call") cards.push({ type: "call" });
    return "";
  });
  return { text: clean.replace(/\s{2,}/g, " ").trim(), cards };
}
