"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { getService } from "@/data/services";
import { cn } from "@/lib/cn";

function ReelSlide({ item, index, total, isActive, isNear, muted }) {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const src = item.videoUrl || item.videoSrc;
  const service = item.services?.[0] ? getService(item.services[0]) : null;

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = muted;
  }, [muted, isNear]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isActive) {
      setPaused(false);
      v.play().catch(() => setPaused(true));
    } else {
      v.pause();
      v.currentTime = 0;
      setProgress(0);
    }
  }, [isActive, isNear]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPaused(false)).catch(() => {});
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <div
      data-index={index}
      className={cn("relative h-full w-full snap-start snap-always overflow-hidden bg-ink", `visual-${item.visual || (index % 4) + 1}`)}
    >
      {isNear && (
        <video
          ref={videoRef}
          src={src}
          poster={item.poster}
          loop
          playsInline
          muted
          preload={isActive ? "auto" : "metadata"}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setProgress(v.currentTime / v.duration);
          }}
          className="absolute inset-0 object-cover w-full h-full"
        />
      )}

      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play video" : "Pause video"}
        className="absolute inset-0 grid w-full h-full place-items-center"
      >
        {paused && (
          <span className="grid text-white rounded-full h-16 w-16 place-items-center bg-black/50 backdrop-blur-sm">
            <Play className="w-7 h-7 ml-1" fill="currentColor" />
          </span>
        )}
      </button>

      <div className="absolute inset-x-0 bottom-0 p-5 pt-24 text-white pointer-events-none bg-gradient-to-t from-black/85 via-black/40 to-transparent">
        <span className="inline-block px-2.5 py-1 mb-3 text-[0.72rem] font-semibold rounded-full bg-white/20 backdrop-blur-sm">
          {item.metric}
        </span>
        <p className="text-lg font-bold leading-tight">{item.name}</p>
        {item.company && <p className="text-sm text-white/75">{item.company}</p>}
        {item.quote && <p className="mt-2 text-sm leading-snug text-white/90 line-clamp-3">“{item.quote}”</p>}
        {service && (
          <Link
            href={`/services/${service.id}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 mt-3 text-xs font-semibold rounded-full pointer-events-auto bg-white text-black"
          >
            {service.emoji} {service.title} →
          </Link>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/20" aria-hidden>
        <div className="h-full bg-white" style={{ width: `${progress * 100}%` }} />
      </div>

      <span className="absolute px-2.5 py-1 text-xs font-semibold text-white rounded-full left-4 top-4 bg-black/45 backdrop-blur-sm">
        {index + 1} / {total}
      </span>
    </div>
  );
}

/**
 * Vertical, scroll-snapping video feed (Reels / Shorts style).
 * Only the slide in view plays; neighbours are preloaded; the rest stay unmounted.
 */
export default function ReelsFeed({ items, startIndex = 0, className, autoFocus = false }) {
  const scrollerRef = useRef(null);
  const [active, setActive] = useState(startIndex);
  const [muted, setMuted] = useState(true);

  const goTo = useCallback(
    (i) => {
      const el = scrollerRef.current;
      if (!el) return;
      const next = Math.max(0, Math.min(items.length - 1, i));
      el.scrollTo({ top: next * el.clientHeight, behavior: "smooth" });
    },
    [items.length]
  );

  useLayoutEffect(() => {
    const el = scrollerRef.current;
    if (el) el.scrollTo({ top: startIndex * el.clientHeight, behavior: "instant" });
    setActive(startIndex);
  }, [startIndex, items]);

  useEffect(() => {
    if (autoFocus) scrollerRef.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index));
        });
      },
      { root, threshold: 0.6 }
    );
    root.querySelectorAll("[data-index]").forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [items]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); goTo(active + 1); }
    if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); goTo(active - 1); }
    if (e.key === "m" || e.key === "M") setMuted((m) => !m);
  };

  if (!items.length) return <p className="text-muted">No video reviews yet.</p>;

  return (
    <div className={cn("relative mx-auto w-full max-w-[400px]", className)}>
      <div
        ref={scrollerRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        role="region"
        aria-label="Video reviews. Scroll or use the arrow keys to move between videos."
        className="no-scrollbar h-full w-full snap-y snap-mandatory overflow-y-scroll overscroll-contain rounded-panel border border-line bg-ink outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {items.map((item, i) => (
          <ReelSlide
            key={item.id}
            item={item}
            index={i}
            total={items.length}
            isActive={i === active}
            isNear={Math.abs(i - active) <= 1}
            muted={muted}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        aria-label={muted ? "Unmute videos" : "Mute videos"}
        className="absolute grid text-white rounded-full right-4 top-4 h-9 w-9 place-items-center bg-black/45 backdrop-blur-sm"
      >
        {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>

      <div className="absolute flex-col hidden gap-2 -right-16 top-1/2 -translate-y-1/2 md:flex">
        <button
          type="button"
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
          aria-label="Previous video"
          className="grid w-11 h-11 border rounded-full place-items-center border-line bg-paper text-ink disabled:opacity-30 hover:bg-surface-hover"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => goTo(active + 1)}
          disabled={active === items.length - 1}
          aria-label="Next video"
          className="grid w-11 h-11 border rounded-full place-items-center border-line bg-paper text-ink disabled:opacity-30 hover:bg-surface-hover"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
