import { useEffect, useRef, useState } from "react";
import { SakugaProgress, SakugaRating, type SakugaProgressHandle } from "./Sakuga";
import { sakugaToast } from "../lib/sakuga";

/**
 * Reading progress (Sakuga progress: storm cloud on the leading edge, a burst
 * and a check when you reach the end). Fixed bottom-left on long pages.
 */
export function ReadingProgress({ label = "Reading" }: { label?: string }) {
  const ref = useRef<SakugaProgressHandle>(null);
  const done = useRef(false);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0;
      setShow(scrollY > innerHeight * 0.6);
      if (p >= 0.985) {
        if (!done.current) {
          done.current = true;
          ref.current?.set(1);
        }
        return;
      }
      if (done.current && p < 0.85) {
        done.current = false;
        ref.current?.reset();
      }
      if (!done.current) ref.current?.set(p);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className={`sc-readprog ${show ? "is-on" : ""}`} aria-hidden={!show}>
      <SakugaProgress ref={ref} label={label} />
    </div>
  );
}

/**
 * "Was this page useful?" — Sakuga rating. Stored on this device only; nothing
 * is sent anywhere until a feedback backend exists.
 */
export function PageFeedback({
  id,
  prompt = "Was this page useful?",
}: {
  id: string;
  prompt?: string;
}) {
  const key = `sc-feedback:${id}`;
  const [v, setV] = useState(0);
  useEffect(() => {
    setV(Number(localStorage.getItem(key) || 0));
  }, [key]);
  return (
    <div className="sc-feedback">
      <div>
        <b>{prompt}</b>
        <small>
          Your rating stays on this device and helps us shape the page in future versions.
        </small>
      </div>
      <SakugaRating
        label={prompt}
        value={v}
        onChange={(n) => {
          setV(n);
          localStorage.setItem(key, String(n));
          if (n > 0)
            sakugaToast(
              n >= 4 ? "Thank you! Glad it helped." : "Thanks. We’ll keep improving this page.",
            );
        }}
      />
    </div>
  );
}
