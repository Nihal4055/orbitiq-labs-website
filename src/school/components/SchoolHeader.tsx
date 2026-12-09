import { slotImage } from "../content/slots";
import { useLocation } from "@tanstack/react-router";
import { ArrowRight, Menu, Plus, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { LOGO, media, mediaSrc } from "../content/media";
import { MAIN_NAV, UTILITY_NAV, type MegaMenu } from "../content/navigation";
import { SCHOOL } from "../content/institution";
import { Eyebrow, SLink } from "./primitives";

export function SchoolHeader() {
  const [solid, setSolid] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    setOpenId(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenId(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  const open = useCallback((id: string) => {
    window.clearTimeout(closeTimer.current);
    setOpenId(id);
  }, []);
  const scheduleClose = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenId(null), 160);
  }, []);

  const active = MAIN_NAV.find((m) => m.id === openId) ?? null;
  const currentTop = MAIN_NAV.find((m) => location.pathname.startsWith(m.href))?.id;

  return (
    <>
      <header
        ref={headerRef}
        className={`sc-header ${solid ? "is-solid" : ""} ${openId ? "is-open" : ""}`}
        onMouseLeave={scheduleClose}
        onMouseEnter={() => window.clearTimeout(closeTimer.current)}
      >
        <div className="sc-utility">
          <div className="sc-container sc-utility__inner">
            <span className="sc-utility__tag">
              An initiative by <SLink href="/">OrbitIQ Labs</SLink>
            </span>
            <nav aria-label="Utility">
              {UTILITY_NAV.map((u) => (
                <SLink key={u.label} href={u.href}>
                  {u.label}
                </SLink>
              ))}
            </nav>
          </div>
        </div>

        <div className="sc-mainbar">
          <div className="sc-container sc-mainbar__inner">
            <SLink href="/school" className="sc-logo" aria-label={`${SCHOOL.name} — home`}>
              <img src={LOGO.src} alt={LOGO.alt} width={LOGO.width} height={LOGO.height} />
            </SLink>

            <nav className="sc-nav" aria-label="Main">
              <ul>
                {MAIN_NAV.map((m) => (
                  <li key={m.id} onMouseEnter={() => open(m.id)}>
                    <SLink
                      href={m.href}
                      className={`sc-nav__trigger ${currentTop === m.id && !openId ? "is-current" : ""}`}
                      onClick={() => setOpenId(null)}
                      onFocus={() => open(m.id)}
                    >
                      {m.label}
                    </SLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="sc-mainbar__actions">
              <SLink
                href="/school/admissions#apply"
                className="sc-btn sc-btn--primary sc-btn--sm sc-apply"
              >
                Apply Now
                <ArrowRight aria-hidden />
              </SLink>
              <button
                type="button"
                className="sc-burger"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
              >
                <Menu aria-hidden />
              </button>
            </div>
          </div>
        </div>

        <div id="sc-mega" className={`sc-mega ${active ? "is-open" : ""}`} aria-hidden={!active}>
          {active ? <MegaPanel key={active.id} menu={active} /> : null}
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

const MENU_IMG: Record<string, string> = {
  about: "aboutus",
  academics: "academics",
  careers: "careers",
  "student-life": "studentlife",
  research: "r&i",
  faculty: "faculty",
  admissions: "admissions",
};

// Cache buster for updated menu images (Dec 2024)
const IMG_VERSION = "?v=20241208";

function MegaPanel({ menu }: { menu: MegaMenu }) {
  const [hover, setHover] = useState<number | null>(null);
  const item = hover !== null ? menu.left[hover] : null;
  const imageKey = item?.image ?? menu.feature.image;
  const img = media[imageKey];
  // One fixed image per menu (aboutus.jpg, academics.jpg …), whatever item is hovered.
  const fixedId = MENU_IMG[menu.id] ?? "";
  const fixedBase = fixedId ? slotImage(fixedId) : undefined;
  const fixed = fixedBase ? fixedBase + IMG_VERSION : undefined;
  return (
    <div className="sc-container sc-mega__grid">
      <div className="sc-mega__left">
        <div className="sc-mega__col-title">
          <Eyebrow>{menu.label}</Eyebrow>
        </div>
        <ul>
          {menu.left.map((l, i) => (
            <li key={l.label}>
              <SLink
                href={l.href}
                className={`sc-mega__cat ${hover === i ? "is-active" : ""}`}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
              >
                {l.label}
                <ArrowRight aria-hidden />
              </SLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="sc-mega__middle">
        <div className="sc-mega__col-title">
          <Eyebrow>{menu.middleTitle}</Eyebrow>
        </div>
        <ul>
          {menu.middle.map((l) => (
            <li key={l.label}>
              <SLink href={l.href} className="sc-mega__link">
                {l.label}
              </SLink>
            </li>
          ))}
        </ul>
        <p className="sc-mega__intro">{menu.intro}</p>
      </div>

      <SLink href={item?.href ?? menu.feature.href} className="sc-mega__feature">
        <div className="sc-mega__img">
          <img
            key={fixed ?? imageKey}
            src={fixed ?? mediaSrc(imageKey)}
            alt=""
            style={{ objectPosition: img.position }}
          />
        </div>
        <div className="sc-mega__caption">
          <Eyebrow amber>{item ? menu.label : menu.feature.eyebrow}</Eyebrow>
          <p className="sc-h4">{item ? item.label : menu.feature.title}</p>
          {item?.blurb ? <p>{item.blurb}</p> : null}
          <span className="sc-link">
            {item ? "Explore" : menu.feature.cta}
            <ArrowRight aria-hidden />
          </span>
        </div>
      </SLink>
    </div>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <div
      className={`sc-mobile ${open ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
    >
      <div className="sc-container sc-mobile__top">
        <SLink href="/school" className="sc-logo" onClick={onClose}>
          <img src={LOGO.src} alt={LOGO.alt} width={LOGO.width} height={LOGO.height} />
        </SLink>
        <button
          type="button"
          className="sc-burger"
          style={{ display: "inline-flex" }}
          aria-label="Close menu"
          onClick={onClose}
        >
          <X aria-hidden />
        </button>
      </div>
      <div className="sc-container sc-mobile__body">
        {MAIN_NAV.map((m) => {
          const isOpen = expanded === m.id;
          return (
            <div key={m.id} className="sc-mobile__group">
              <button
                type="button"
                className="sc-mobile__toggle"
                aria-expanded={isOpen}
                onClick={() => setExpanded(isOpen ? null : m.id)}
              >
                {m.label}
                <Plus aria-hidden />
              </button>
              <div className={`sc-mobile__panel ${isOpen ? "is-open" : ""}`}>
                <div>
                  <ul>
                    <li>
                      <SLink href={m.href} onClick={onClose}>
                        Overview
                      </SLink>
                    </li>
                    {[...m.left, ...m.middle]
                      .filter((l, i, arr) => arr.findIndex((x) => x.href === l.href) === i)
                      .map((l) => (
                        <li key={l.label}>
                          <SLink href={l.href} onClick={onClose}>
                            {l.label}
                          </SLink>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
        <div style={{ marginTop: "2rem" }}>
          <SLink
            href="/school/admissions#apply"
            className="sc-btn sc-btn--primary"
            onClick={onClose}
          >
            Apply Now <ArrowRight aria-hidden />
          </SLink>
        </div>
        <div className="sc-mobile__utility">
          {UTILITY_NAV.map((u) => (
            <SLink key={u.label} href={u.href} onClick={onClose}>
              {u.label}
            </SLink>
          ))}
          <SLink href="/" onClick={onClose}>
            OrbitIQ Labs ↗
          </SLink>
        </div>
      </div>
    </div>
  );
}
