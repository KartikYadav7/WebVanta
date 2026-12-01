"use client";

import { useEffect, useState } from "react";

/** 2px indigo reading-progress bar pinned to the top (from webvanta2.html). */
export default function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div aria-hidden className="fixed left-0 top-0 z-[100] h-0.5 bg-brand transition-[width] duration-75 ease-linear" style={{ width: `${p}%` }} />;
}
