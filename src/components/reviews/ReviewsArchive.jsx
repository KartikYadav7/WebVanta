"use client";

import { useMemo, useState } from "react";
import { filterReviews, reviewFilters, reviews, videoReviews } from "@/data/reviews";
import Em from "@/components/ui/Em";
import FilterPills from "@/components/ui/FilterPills";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import { ReviewCardSkeleton } from "@/components/ui/Shimmer";
import useInfiniteList from "@/hooks/useInfiniteList";
import ReviewCard from "./ReviewCard";
import ReelsFeed from "./ReelsFeed";
import ReelsOverlay from "./ReelsOverlay";

const PAGE_SIZE = 6;

export default function ReviewsArchive() {
  const [filter, setFilter] = useState("all");
  const [reelStart, setReelStart] = useState(null); // index into videoReviews, or null when closed

  const filtered = useMemo(() => filterReviews(reviews, filter), [filter]);
  const { visible, hasMore, loading, sentinelRef } = useInfiniteList({
    items: filtered,
    pageSize: PAGE_SIZE,
    resetKey: filter,
  });

  return (
    <main className="py-10 sm:py-16">
      <Section id="all-reviews">
        <PageHeader
          tag="Client Reviews"
          title={
            <>
              All reviews from <Em>real clients.</Em>
            </>
          }
          description="Read text quotes, or switch to Video reels and scroll through client walkthroughs one by one."
          backHref="/#reviews"
        />

        <FilterPills
          filters={reviewFilters}
          value={filter}
          onChange={setFilter}
          label="Filter all reviews"
        />

        {filter === "video" ? (
          <ReelsFeed items={videoReviews} className="h-[min(78vh,720px)] min-h-[460px]" />
        ) : filtered.length === 0 ? (
          <p className="text-muted">No reviews in this category yet.</p>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((t) => (
                <ReviewCard key={t.id} t={t} onPlayVideo={(r) => setReelStart(Math.max(0, videoReviews.findIndex((v) => v.id === r.id)))} />
              ))}
              {loading &&
                Array.from({ length: 3 }).map((_, i) => (
                  <ReviewCardSkeleton key={`sk-${i}`} />
                ))}
            </div>
            {hasMore && (
              <div
                ref={sentinelRef}
                className="h-8 mt-8"
                aria-hidden
              />
            )}
            {hasMore && (
              <p className="mt-2 text-sm text-center text-muted" aria-live="polite">
                {loading ? "Loading more reviews…" : "Scroll to load more"}
              </p>
            )}
          </>
        )}

        {reelStart !== null && (
          <ReelsOverlay items={videoReviews} startIndex={reelStart} onClose={() => setReelStart(null)} />
        )}
      </Section>
    </main>
  );
}
