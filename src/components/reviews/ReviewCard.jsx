"use client";

import { Play } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import { getReviewType } from "@/data/reviews";

export default function ReviewCard({ t, onPlayVideo }) {
  const type = getReviewType(t);
  const isVideo = type === "video";

  return (
    <figure className="flex flex-col h-full gap-5 p-6 panel sm:p-7">
      <div className="flex flex-wrap items-center gap-2">
        <span className="self-start font-semibold tag bg-brand-soft text-brand">{t.metric}</span>
        <span className="tag">{isVideo ? "Video" : "Text"}</span>
      </div>

      {isVideo ? (
        <button
          type="button"
          onClick={() => onPlayVideo?.(t)}
          className="relative overflow-hidden text-left border group rounded-xl border-line bg-ink aspect-video"
          aria-label={`Play video review from ${t.name}`}
        >
          {t.poster ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={t.poster} alt="" className="object-cover w-full h-full opacity-80" />
          ) : (
            <div className={`absolute inset-0 visual-${t.visual || 1}`} />
          )}
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid transition-transform rounded-full h-14 w-14 place-items-center bg-paper text-ink shadow-panel group-hover:scale-105">
              <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
            </span>
          </span>
        </button>
      ) : null}

      <blockquote className="text-[1.02rem] leading-snug">“{t.quote}”</blockquote>

      <figcaption className="flex items-center gap-3 pt-4 mt-auto border-t border-line">
        <Avatar name={t.initials || t.name} size={42} />
        <div className="leading-tight">
          <p className="font-semibold">{t.name}</p>
          {t.company && <p className="text-sm text-muted">{t.company}</p>}
        </div>
      </figcaption>
    </figure>
  );
}
