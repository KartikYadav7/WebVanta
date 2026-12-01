"use client";

import { useState } from "react";
import Link from "next/link";
import ReviewCard from "@/components/reviews/ReviewCard";
import ReelsOverlay from "@/components/reviews/ReelsOverlay";
import { getReviewType } from "@/data/reviews";

/** Reviews attached to one service. Video cards open the reels viewer scoped to this service's videos. */
export default function ServiceReviews({ title, reviews }) {
  const [reelStart, setReelStart] = useState(null);
  const videos = reviews.filter((r) => getReviewType(r) === "video");

  return (
    <>
      <div className="flex flex-col justify-between gap-3 mb-6 sm:flex-row sm:items-end">
        <div>
          <p className="section-tag mb-2">Client reviews</p>
          <h2 className="text-3xl">What clients say about {title}</h2>
        </div>
        <Link href="/reviews" className="text-sm font-semibold underline text-ink underline-offset-4">
          See all reviews →
        </Link>
      </div>

      {reviews.length === 0 ? (
        <p className="text-muted">Reviews for this service are coming soon.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <ReviewCard
              key={r.id}
              t={r}
              onPlayVideo={(v) => setReelStart(Math.max(0, videos.findIndex((x) => x.id === v.id)))}
            />
          ))}
        </div>
      )}

      {reelStart !== null && (
        <ReelsOverlay items={videos} startIndex={reelStart} onClose={() => setReelStart(null)} />
      )}
    </>
  );
}
