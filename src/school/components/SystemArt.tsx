/**
 * Brand art for the OrbitIQ Labs systems (Morbius, Prometheus, Parallax, Aethel):
 * the product logo framed on an ink card with a fine grid, the system name as a
 * quiet outlined watermark and the school's copper/gold accents. No glow, no motion.
 * Styles: .sy- in final.css.
 */
const LOGO: Record<string, string> = {
  Morbius: "/school/systems/morbius.png",
  Prometheus: "/school/systems/prometheus.png",
  Parallax: "/school/systems/parallax.png",
  Aethel: "/school/systems/aethel.png",
};
const ACCENT: Record<string, string> = {
  Morbius: "#e9c489",
  Prometheus: "#e8553a",
  Parallax: "#c9a35f",
  Aethel: "#f0d39c",
};
export function SystemArt({
  name,
  logo = true,
  align = "center",
  className,
}: {
  name: string;
  logo?: boolean;
  align?: "center" | "right";
  className?: string;
}) {
  return (
    <div
      className={`sy sy--${name.toLowerCase()} is-${align}${className ? ` ${className}` : ""}`}
      style={{ ["--sy-a" as string]: ACCENT[name] ?? "#e9c489" }}
      aria-hidden
    >
      <span className="sy-grid" />
      <span className="sy-mark">{name.toUpperCase()}</span>
      {logo ? (
        <span className="sy-logo">
          <img src={LOGO[name]} alt="" loading="lazy" />
        </span>
      ) : null}
    </div>
  );
}
export const systemLogo = (name: string) => LOGO[name];
