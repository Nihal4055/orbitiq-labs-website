/**
 * Image / video slot system.
 *
 * Any file in src/school/assets/slots/ named `<slot-id>.<ext>` is picked up at
 * build time and used wherever that slot appears. Missing slots render a
 * designed placeholder that states what image belongs there.
 */
const imageFiles = import.meta.glob("../assets/slots/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const videoFiles = import.meta.glob("../assets/slots/*.{mp4,webm,MP4}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const index = (files: Record<string, string>) => {
  const out: Record<string, string> = {};
  for (const [path, url] of Object.entries(files)) {
    const base = path
      .split("/")
      .pop()!
      .replace(/\.[^.]+$/, "");
    out[base] = url;
  }
  return out;
};
const docFiles = import.meta.glob("../assets/slots/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const IMAGES = index(imageFiles);
const DOCS = index(docFiles);
export const slotDoc = (id: string): string | undefined => DOCS[id];
const VIDEOS = index(videoFiles);

export const slotImage = (id: string): string | undefined => IMAGES[id];
export const slotVideo = (id: string): string | undefined => VIDEOS[id];
/** Short muted loop for cards: `<id>-preview.mp4`, falling back to the full film. */
export const slotPreview = (id: string): string | undefined =>
  VIDEOS[`${id}-preview`] ?? VIDEOS[id];
export const slotFilled = (id: string) => Boolean(IMAGES[id]);

export type Ratio = "16:9" | "21:9" | "4:3" | "3:2" | "1:1" | "4:5" | "3:4" | "2:3" | "9:16";
const RATIO: Record<Ratio, [number, number]> = {
  "16:9": [1920, 1080],
  "21:9": [2520, 1080],
  "4:3": [1600, 1200],
  "3:2": [1800, 1200],
  "1:1": [1400, 1400],
  "4:5": [1200, 1500],
  "3:4": [1200, 1600],
  "2:3": [1200, 1800],
  "9:16": [1080, 1920],
};
export const ratioSize = (r: Ratio) => RATIO[r];

export interface SlotDef {
  id: string;
  /** Short name of what belongs here. */
  title: string;
  /** Art direction for the photographer / editor. */
  brief: string;
  ratio: Ratio;
  /** Where it is used (for the guide). */
  where: string;
  video?: boolean;
}

/** Hue per tone so placeholders are not all identical. */
const TONES = [
  ["#0f182c", "#1d2c4d", "#c9a35f"],
  ["#10171c", "#183238", "#6bb7c8"],
  ["#15110b", "#2b2013", "#d9a35a"],
  ["#111024", "#24204a", "#9a8cff"],
  ["#0d1a14", "#173226", "#7ccf9e"],
  ["#1a0f12", "#341b22", "#e0897b"],
];
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function wrap(text: string, max: number, lines: number) {
  const words = text.split(/\s+/);
  const out: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max) {
      out.push(cur.trim());
      cur = w;
      if (out.length === lines) break;
    } else cur += " " + w;
  }
  if (out.length < lines && cur.trim()) out.push(cur.trim());
  if (out.length === lines && words.join(" ").length > out.join(" ").length)
    out[lines - 1] = out[lines - 1].replace(/[,.;:]?$/, "…");
  return out;
}

/** A designed SVG placeholder that tells the editor which image to supply. */
export function placeholderSrc(
  def: Pick<SlotDef, "id" | "title" | "brief" | "ratio"> & { video?: boolean },
) {
  const [w, h] = RATIO[def.ratio];
  const [bg1, bg2, accent] = TONES[hash(def.id) % TONES.length];
  const unit = Math.min(w, h);
  const fsTitle = Math.round(unit * 0.07);
  const fsBody = Math.round(unit * 0.03);
  const fsLabel = Math.round(unit * 0.022);
  const cx = w / 2;
  const portrait = h > w * 1.2;
  const titleLines = wrap(def.title, portrait ? 16 : 28, 2);
  const briefLines = wrap(def.brief, portrait ? 30 : 56, portrait ? 6 : 4);
  const blockH = titleLines.length * fsTitle * 1.15 + 24 + briefLines.length * fsBody * 1.5;
  let y = h / 2 - blockH / 2 + fsTitle;
  const titleSvg = titleLines
    .map(
      (l, i) =>
        `<text x="${cx}" y="${y + i * fsTitle * 1.15}" text-anchor="middle" font-family="Instrument Serif, Georgia, serif" font-style="italic" font-size="${fsTitle}" fill="#f4f2ed">${esc(l)}</text>`,
    )
    .join("");
  y += titleLines.length * fsTitle * 1.15 + 24;
  const briefSvg = briefLines
    .map(
      (l, i) =>
        `<text x="${cx}" y="${y + i * fsBody * 1.5}" text-anchor="middle" font-family="Manrope, Helvetica, sans-serif" font-size="${fsBody}" fill="rgba(244,242,237,0.62)">${esc(l)}</text>`,
    )
    .join("");
  const r = unit * 0.42;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg2}"/><stop offset="1" stop-color="${bg1}"/></linearGradient>
<pattern id="p" width="${unit / 14}" height="${unit / 14}" patternUnits="userSpaceOnUse"><path d="M ${unit / 14} 0 L 0 0 0 ${unit / 14}" fill="none" stroke="rgba(255,255,255,0.045)" stroke-width="1"/></pattern></defs>
<rect width="100%" height="100%" fill="url(#g)"/><rect width="100%" height="100%" fill="url(#p)"/>
<g fill="none" stroke="${accent}" stroke-opacity="0.22"><circle cx="${w * 0.78}" cy="${h * 0.24}" r="${r}"/><circle cx="${w * 0.78}" cy="${h * 0.24}" r="${r * 0.62}" stroke-dasharray="4 10"/><ellipse cx="${w * 0.2}" cy="${h * 0.86}" rx="${r * 0.9}" ry="${r * 0.3}"/></g>
<circle cx="${w * 0.78 + r * 0.62}" cy="${h * 0.24}" r="${unit * 0.008}" fill="${accent}"/>
<rect x="${unit * 0.05}" y="${unit * 0.05}" width="${fsLabel * 13}" height="${fsLabel * 2}" rx="${fsLabel}" fill="rgba(0,0,0,0.35)" stroke="${accent}" stroke-opacity="0.6"/>
<text x="${unit * 0.05 + fsLabel * 6.5}" y="${unit * 0.05 + fsLabel * 1.35}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="${fsLabel}" letter-spacing="2" fill="${accent}">${def.video ? "VIDEO SLOT" : "IMAGE SLOT"}</text>
${titleSvg}${briefSvg}
<text x="${cx}" y="${h - unit * 0.06}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="${fsLabel}" fill="rgba(244,242,237,0.5)">${esc(def.id)}.${def.video ? "mp4" : "jpg"} · ${w}×${h}</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** Resolve a slot to a real file or its placeholder. */
export function resolveSlot(def: SlotDef) {
  return slotImage(def.id) ?? placeholderSrc(def);
}
