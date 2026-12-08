import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { GooeyNav } from "../components/bits";
import { COMPANY, PROJECTS, tel } from "../data/projects";
import { openArjun } from "./arjun/bus";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Find a home", to: "/find" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const { pathname } = useLocation();
  const go = useNavigate();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const active = Math.max(
    0,
    NAV.findIndex((n) => (n.to === "/" ? pathname === "/" : pathname.startsWith(n.to))),
  );
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setSolid(y > 60);
      setHidden(y > 400 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  // the gooey pill measures its items; re-measure once the web fonts have landed
  useEffect(() => {
    const kick = () => window.dispatchEvent(new Event("resize"));
    document.fonts?.ready.then(kick);
    const t = window.setTimeout(kick, 3600);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
  }, [open]);
  return (
    <header className={`hd${solid ? " is-solid" : ""}${hidden && !open ? " is-hidden" : ""}${open ? " is-open" : ""}`}>
      <div className="hd__in">
        <Link to="/" className="hd__logo" aria-label="Bhandary Builders home">
          <img src="/img/logo-t.png" alt="Bhandary Builders" width={150} height={61} />
        </Link>
        <div className="hd__nav">
          <GooeyNav
            items={NAV.map((n) => ({ label: n.label }))}
            activeIndex={active}
            onChange={(i: number) => go(NAV[i].to)}
            theme="light"
            color="#121a17"
            colors={["#b4532a", "#c39a52", "#1f5e5b"]}
            size="md"
          />
        </div>
        <button type="button" className="hd__arjun" onClick={() => openArjun()} data-magnet="0.3">
          <span className="hd__face" aria-hidden>
            <img src="/img/arjun-face.svg" alt="" />
          </span>
          <span>
            <b>Ask Arjun</b>
            <small>Replies instantly</small>
          </span>
        </button>
        <button
          type="button"
          className="hd__burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav className="hd__sheet" aria-label="Mobile" data-lenis-prevent>
        <div className="hd__sheet-arch" aria-hidden>
          <img src="/photos/kadri-arch.webp" alt="" />
        </div>
        <ul>
          {NAV.map((n, i) => (
            <li key={n.to} style={{ ["--i" as string]: i }}>
              <Link to={n.to} className={i === active ? "is-on" : ""}>
                <i>{["i", "ii", "iii", "iv", "v"][i]}.</i>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hd__sheet-projects" style={{ ["--i" as string]: 6 }}>
          {PROJECTS.map((p) => (
            <Link key={p.slug} to={`/projects/${p.slug}`}>
              <img src={p.image} alt="" />
              <span>{p.short}</span>
            </Link>
          ))}
        </div>
        <div className="hd__sheet-foot" style={{ ["--i" as string]: 7 }}>
          <a href={tel(COMPANY.phones[0])}>{COMPANY.phones[0]}</a>
          <button type="button" onClick={() => (setOpen(false), openArjun())}>
            Ask Arjun →
          </button>
        </div>
      </nav>
    </header>
  );
}
