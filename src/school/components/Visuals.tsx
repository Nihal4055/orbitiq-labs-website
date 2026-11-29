import {
  ArrowUpRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Repeat2,
  Send,
  Share2,
  ThumbsUp,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { slotImage, slotVideo, resolveSlot, type SlotDef } from "../content/slots";
import {
  accountOf,
  SOCIAL_POSTS,
  type SocialPost,
  type StoryGroup,
  type Tile,
} from "../content/visual";
import { Eyebrow, Pic, Slot, SLink, useReducedMotion } from "./primitives";

/* ───────────────────────── hooks ───────────────────────── */
/** Continuous visibility (not one-shot). */
export function useVisible<T extends Element>(margin = "0px") {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      rootMargin: margin,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, visible] as const;
}

export function TileImage({ t, className }: { t: Tile; className?: string }) {
  if (t.image) return <Pic k={t.image} className={className} />;
  return <Slot def={t.slot!} className={className} alt={t.caption} />;
}

/* ───────────────────────── Lightbox (video) ───────────────────────── */
export function Lightbox({
  slot,
  title,
  onClose,
  src,
  poster,
}: {
  slot: SlotDef;
  title: string;
  onClose: () => void;
  src?: string;
  poster?: string;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [onClose]);
  const video = src ?? slotVideo(slot.id);
  return createPortal(
    <div
      className="sc-root sc-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div className="sc-lightbox__inner" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          className="sc-lightbox__close"
          aria-label="Close"
          onClick={onClose}
        >
          <X aria-hidden />
        </button>
        {video ? (
          <video src={video} poster={poster ?? slotImage(slot.id)} controls autoPlay playsInline />
        ) : (
          <div className="sc-lightbox__empty">
            <img src={resolveSlot(slot)} alt="" />
            <div>
              <p className="sc-eyebrow sc-eyebrow--amber">OrbitIQ film</p>
              <p className="sc-h4" style={{ margin: "0.75rem 0" }}>
                {title}
              </p>
              <p className="sc-small">Streaming shortly. Follow OrbitIQ Labs for the full film.</p>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

/* ───────────────────────── Story reel (MU-style video stack) ───────────────────────── */
export function StoryStack({ group }: { group: StoryGroup }) {
  const n = group.items.length;
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [ref, visible] = useVisible<HTMLDivElement>();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!visible || hover || reduced || open !== null) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % n), 4600);
    return () => window.clearInterval(t);
  }, [visible, hover, reduced, open, n]);

  const go = (d: number) => setActive((a) => (a + d + n) % n);

  return (
    <div ref={ref} className="sc-story">
      <svg
        className="sc-story__bg"
        viewBox="0 0 1200 600"
        aria-hidden
        preserveAspectRatio="xMidYMid slice"
      >
        <path d="M-80 520 C 260 380, 420 120, 760 80 S 1220 160, 1300 -40" />
        <path d="M-120 640 C 300 500, 520 260, 880 220 S 1260 300, 1340 120" />
      </svg>
      <div className="sc-story__card">
        <div
          className="sc-story__deck"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {group.items.map((it, i) => {
            const p = (i - active + n) % n;
            const pos =
              p === 0 ? "0" : p === 1 ? "1" : p === 2 ? "2" : p === n - 1 ? "out" : "hide";
            // Only the item flagged with `video` plays; every other card is a still image.
            const video = it.video ? slotVideo(it.video) : undefined;
            const still = it.poster ? slotImage(it.poster) : undefined;
            return (
              <button
                key={it.slot.id}
                type="button"
                className="sc-story__reel"
                data-pos={pos}
                tabIndex={p === 0 ? 0 : -1}
                aria-hidden={p !== 0}
                aria-label={video ? `Play: ${it.caption}` : it.caption}
                onClick={() => (p === 0 ? video && setOpen(i) : setActive(i))}
              >
                {video && p === 0 && !reduced ? (
                  <video
                    src={video}
                    poster={still ?? slotImage(it.slot.id)}
                    muted
                    loop
                    autoPlay
                    playsInline
                  />
                ) : still ? (
                  <img src={still} alt="" loading="lazy" />
                ) : (
                  <Slot def={it.slot} alt="" />
                )}
                <span className="sc-story__cap">
                  <small>{it.kicker}</small>
                  {it.caption}
                </span>
              </button>
            );
          })}
          <div className="sc-story__dots" role="tablist" aria-label="Stories">
            {group.items.map((it, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={it.caption}
                className={i === active ? "is-active" : ""}
                onClick={() => setActive(i)}
              >
                {i === active && !hover && !reduced ? <i key={active} /> : null}
              </button>
            ))}
          </div>
        </div>
        <div className="sc-story__text">
          <h2 className="sc-story__title">
            <s>{group.strike}</s> <em>{group.title}</em>
          </h2>
          <p>{group.body}</p>
          <div className="sc-story__actions">
            <SLink href={group.cta.href} className="sc-btn sc-btn--dark">
              <ArrowUpRight aria-hidden />
              {group.cta.label}
            </SLink>
            <div className="sc-story__nav">
              <button
                type="button"
                className="sc-iconbtn"
                aria-label="Previous story"
                onClick={() => go(-1)}
              >
                <ChevronLeft aria-hidden />
              </button>
              <button
                type="button"
                className="sc-iconbtn"
                aria-label="Next story"
                onClick={() => go(1)}
              >
                <ChevronRight aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </div>
      {open !== null ? (
        <Lightbox
          slot={group.items[open].slot}
          title={group.items[open].caption}
          src={group.items[open].video ? slotVideo(group.items[open].video!) : undefined}
          poster={group.items[open].poster ? slotImage(group.items[open].poster!) : undefined}
          onClose={() => setOpen(null)}
        />
      ) : null}
    </div>
  );
}

/* ───────────────────────── Social wall (live-moving feed) ───────────────────────── */
function PlatformMark({ p }: { p: SocialPost["platform"] }) {
  if (p === "instagram")
    return <img className="sc-pm sc-pm--img" src="/school/logos/instagram.png" alt="Instagram" />;
  if (p === "linkedin")
    return <img className="sc-pm sc-pm--img is-sq" src="/school/logos/linkedin.png" alt="LinkedIn" />;
  return (
    <span className="sc-pm sc-pm--x" aria-label="X">
      𝕏
    </span>
  );
}

function PostImage({ post }: { post: SocialPost }) {
  if (post.image) return <Pic k={post.image} />;
  if (post.slot) return <Slot def={post.slot} />;
  return null;
}

export function PostCard({ post }: { post: SocialPost }) {
  const acc = accountOf(post);
  const hasImg = Boolean(post.image || post.slot);
  return (
    <article className={`sc-post sc-post--${post.platform}`}>
      <header className="sc-post__head">
        <span className="sc-post__avatar">
          <img src="/favicon.ico" alt="" />
        </span>
        <span className="sc-post__who">
          <b>{acc.name}</b>
          <small>
            {post.platform === "linkedin" ? "Company · " : "@"}
            {post.platform === "linkedin" ? post.time : acc.handle}
          </small>
        </span>
        <PlatformMark p={post.platform} />
      </header>
      {post.platform !== "instagram" ? <p className="sc-post__text">{post.text}</p> : null}
      {hasImg ? (
        <div className={`sc-post__img ${post.platform === "instagram" ? "is-square" : ""}`}>
          <PostImage post={post} />
        </div>
      ) : null}
      <footer className="sc-post__actions" aria-hidden>
        {post.platform === "instagram" ? (
          <>
            <Heart />
            <MessageCircle />
            <Send />
            <Bookmark style={{ marginLeft: "auto" }} />
          </>
        ) : post.platform === "linkedin" ? (
          <>
            <ThumbsUp />
            <MessageCircle />
            <Repeat2 />
            <Send />
          </>
        ) : (
          <>
            <MessageCircle />
            <Repeat2 />
            <Heart />
            <Share2 />
          </>
        )}
      </footer>
      {post.platform === "instagram" ? (
        <p className="sc-post__text">
          <b>{acc.handle}</b> {post.text}{" "}
          {post.tags ? <span className="sc-post__tags">{post.tags.join(" ")}</span> : null}
        </p>
      ) : post.tags ? (
        <p className="sc-post__tags" style={{ padding: "0 1rem 1rem" }}>
          {post.tags.join(" ")}
        </p>
      ) : null}
    </article>
  );
}

export function SocialWall({
  eyebrow = "Social",
  title,
  body,
  posts = SOCIAL_POSTS,
  tone = "dark",
}: {
  eyebrow?: string;
  title: ReactNode;
  body: ReactNode;
  posts?: SocialPost[];
  tone?: "dark" | "light";
}) {
  const reduced = useReducedMotion();
  const [ref, visible] = useVisible<HTMLDivElement>("200px");
  const cols = [
    posts.filter((_, i) => i % 3 === 0),
    posts.filter((_, i) => i % 3 === 1),
    posts.filter((_, i) => i % 3 === 2),
  ];
  return (
    <section
      className={`sc-social ${tone === "dark" ? "sc-dark" : "sc-ivory"}`}
      aria-label="Social feed"
    >
      <svg className="sc-social__bg" viewBox="0 0 800 800" aria-hidden>
        <path d="M-50 700 C 150 520, 260 260, 520 120 S 900 60, 960 -40" />
      </svg>
      <div className="sc-container sc-social__grid">
        <div className="sc-social__intro">
          <Eyebrow amber>{eyebrow}</Eyebrow>
          <h2 className="sc-h2" style={{ margin: "1.25rem 0" }}>
            {title}
          </h2>
          <div className="sc-body">{body}</div>
          <div className="sc-btns" style={{ marginTop: "2rem" }}>
            <a
              className={`sc-btn ${tone === "dark" ? "sc-btn--light" : "sc-btn--dark"}`}
              href="https://instagram.com/orbitiqlabs"
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow on Instagram <ArrowUpRight aria-hidden />
            </a>
            <a
              className="sc-btn sc-btn--ghost"
              href="https://linkedin.com/company/orbitiqlabs"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ArrowUpRight aria-hidden />
            </a>
          </div>

        </div>
        <div
          ref={ref}
          className={`sc-social__wall ${reduced ? "is-static" : ""} ${visible ? "" : "is-paused"}`}
        >
          {cols.map((c, i) => (
            <div key={i} className={`sc-social__col sc-social__col--${i}`}>
              <div className="sc-social__track">
                {[...c, ...c].map((p, j) => (
                  <div key={`${p.id}-${j}`} aria-hidden={j >= c.length || undefined}>
                    <PostCard post={p} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Bento gallery ───────────────────────── */
export function Bento({ tiles }: { tiles: Tile[] }) {
  return (
    <div className="sc-bento">
      {tiles.map((t, i) => (
        <figure
          key={i}
          className={`sc-bento__tile ${t.span ? `is-${t.span}` : ""}`}
          style={{ ["--i" as string]: i }}
        >
          <TileImage t={t} />
          <figcaption>{t.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ───────────────────────── Moving image strip ───────────────────────── */
export function ImageStrip({
  tiles,
  reverse,
  slow,
}: {
  tiles: Tile[];
  reverse?: boolean;
  slow?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <div className={`sc-strip ${reduced ? "is-static" : ""}`}>
      <div
        className={`sc-strip__track ${reverse ? "is-rev" : ""}`}
        style={{ animationDuration: slow ? "80s" : "55s" }}
      >
        {[...tiles, ...tiles].map((t, i) => (
          <figure key={i} className="sc-strip__item" aria-hidden={i >= tiles.length || undefined}>
            <TileImage t={t} />
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── Live ticker ───────────────────────── */
export function LiveTicker({
  items,
  label = "Now at OrbitIQ",
}: {
  items: { text: string; href: string }[];
  label?: string;
}) {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % items.length), 3800);
    return () => window.clearInterval(t);
  }, [items.length, reduced]);
  return (
    <div className="sc-ticker" aria-live="off">
      <div className="sc-container sc-ticker__inner">
        <span className="sc-ticker__label">
          <i aria-hidden /> {label}
        </span>
        <div className="sc-ticker__window">
          {items.map((it, k) => (
            <SLink
              key={k}
              href={it.href}
              className={`sc-ticker__item ${k === i ? "is-active" : k === (i - 1 + items.length) % items.length ? "is-prev" : ""}`}
            >
              {it.text} <ArrowUpRight aria-hidden />
            </SLink>
          ))}
        </div>
        <span className="sc-ticker__count" aria-hidden>
          {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

/* ───────────────────────── Sticky stacking cards ───────────────────────── */
export function StackCards({ children }: { children: ReactNode[] }) {
  return (
    <div className="sc-stackcards">
      {children.map((c, i) => (
        <div key={i} className="sc-stackcards__item" style={{ ["--i" as string]: i }}>
          {c}
        </div>
      ))}
    </div>
  );
}
