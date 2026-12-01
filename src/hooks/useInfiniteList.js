"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Client-side infinite list with a loading window for shimmer UI.
 * `resetKey` should change when the filtered source changes.
 */
export default function useInfiniteList({ items, pageSize = 6, resetKey, delay = 480 }) {
  const [count, setCount] = useState(pageSize);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef(null);
  const lockRef = useRef(false);

  useEffect(() => {
    setCount(pageSize);
    setLoading(false);
    lockRef.current = false;
  }, [resetKey, pageSize]);

  const visible = items.slice(0, count);
  const hasMore = count < items.length;

  const loadMore = useCallback(() => {
    if (lockRef.current || !hasMore) return;
    lockRef.current = true;
    setLoading(true);
    window.setTimeout(() => {
      setCount((c) => Math.min(c + pageSize, items.length));
      setLoading(false);
      lockRef.current = false;
    }, delay);
  }, [delay, hasMore, items.length, pageSize]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore();
      },
      { rootMargin: "280px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loadMore, visible.length]);

  return { visible, hasMore, loading, sentinelRef };
}
