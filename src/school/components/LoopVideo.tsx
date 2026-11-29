import { useEffect, useRef } from "react";

/**
 * Muted, looping background film. Plays continuously while on screen and
 * pauses off screen to save battery. Falls back to the poster if missing.
 */
export function LoopVideo({
  src,
  poster,
  label,
  className,
}: {
  src?: string;
  poster?: string;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.1 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  if (!src) return poster ? <img src={poster} alt={label} className={className} /> : null;
  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      aria-label={label}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
    />
  );
}
