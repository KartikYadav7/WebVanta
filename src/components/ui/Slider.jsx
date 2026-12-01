"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export default function Slider({
  label,
  children,
  itemClassName = "w-[82%] sm:w-[340px] md:w-[360px]",
  showDots = true,
}) {
  const trackRef = useRef(null);
  const itemRefs = useRef([]);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [activeIndex, setActiveIndex] = useState(0);

  const items = Children.toArray(children);
  const total = items.length;

  const getScrollOffsetForItem = useCallback((idx) => {
    const el = trackRef.current;
    const target = itemRefs.current[idx];
    if (!el || !target) return 0;

    const styles = window.getComputedStyle(el);
    const padLeft = parseFloat(styles.paddingLeft) || 0;
    const maxScroll = Math.max(el.scrollWidth - el.clientWidth, 0);
    return Math.min(Math.max(target.offsetLeft - padLeft, 0), maxScroll);
  }, []);

  const updateState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = Math.max(el.scrollWidth - el.clientWidth, 0);
    const atStart = el.scrollLeft <= 6;
    const atEnd = el.scrollLeft >= maxScroll - 6;
    setEdge({ start: atStart, end: atEnd });

    const styles = window.getComputedStyle(el);
    const padLeft = parseFloat(styles.paddingLeft) || 0;
    const currentPos = el.scrollLeft + padLeft;

    let closestIdx = 0;
    let minDistance = Infinity;
    itemRefs.current.forEach((node, idx) => {
      if (!node) return;
      const dist = Math.abs(node.offsetLeft - currentPos);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    updateState();
    window.addEventListener("resize", updateState);
    return () => window.removeEventListener("resize", updateState);
  }, [updateState]);

  const scrollToIndex = useCallback(
    (idx) => {
      const el = trackRef.current;
      if (!el || total === 0) return;
      const clamped = Math.max(0, Math.min(idx, total - 1));
      el.scrollTo({
        left: getScrollOffsetForItem(clamped),
        behavior: "smooth",
      });
    },
    [getScrollOffsetForItem, total]
  );

  // Move one card backward (-1) or forward (+1) from the actual leftmost visible card
  const scrollByOneCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;

    const targetIdx = Math.max(0, Math.min(activeIndex + dir, total - 1));
    const targetLeft = getScrollOffsetForItem(targetIdx);

    // If clamping at maxScroll resulted in the same scrollLeft, step back one index further
    if (dir < 0 && Math.abs(targetLeft - el.scrollLeft) < 4 && targetIdx > 0) {
      scrollToIndex(targetIdx - 1);
      return;
    }

    scrollToIndex(targetIdx);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="relative"
    >
      <div className="relative flex items-center">
        {/* Left Edge Arrow Button */}
        <button
          type="button"
          aria-label="Previous"
          disabled={edge.start}
          onClick={() => scrollByOneCard(-1)}
          className={cn(
            "absolute -left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-panel transition-all duration-150 sm:-left-5 sm:h-12 sm:w-12",
            edge.start
              ? "cursor-not-allowed opacity-35"
              : "hover:scale-105 hover:bg-surface active:scale-95"
          )}
        >
          <ArrowLeft className="h-4 w-4 stroke-[2.25] sm:h-5 sm:w-5" />
        </button>

        {/* Scroll Track */}
        <div
          ref={trackRef}
          onScroll={updateState}
          tabIndex={0}
          className="flex w-full gap-4 px-2 pt-3 pb-6 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth sm:gap-6 sm:px-4"
        >
          {items.map((child, idx) => (
            <div
              key={child.key ?? idx}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={cn(
                "shrink-0 snap-start transition-transform duration-300",
                idx % 2 === 0 ? "hover:-rotate-[1deg]" : "hover:rotate-[1deg]",
                itemClassName
              )}
            >
              {child}
            </div>
          ))}
        </div>

        {/* Right Edge Arrow Button */}
        <button
          type="button"
          aria-label="Next"
          disabled={edge.end}
          onClick={() => scrollByOneCard(1)}
          className={cn(
            "absolute -right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-panel transition-all duration-150 sm:-right-5 sm:h-12 sm:w-12",
            edge.end
              ? "cursor-not-allowed opacity-35"
              : "hover:scale-105 hover:bg-surface active:scale-95"
          )}
        >
          <ArrowRight className="h-4 w-4 stroke-[2.25] sm:h-5 sm:w-5" />
        </button>
      </div>

      {/* Pagination Dots */}
      {showDots && total > 1 && (
        <div
          className="flex flex-wrap items-center justify-center gap-2 mt-2"
          role="tablist"
          aria-label="Slide pagination"
        >
          {items.map((_, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => scrollToIndex(idx)}
                className={cn(
                  "h-2.5 w-2.5 rounded-full transition-all duration-200",
                  isActive
                    ? "scale-110 bg-brand"
                    : "bg-line hover:bg-line-strong"
                )}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}