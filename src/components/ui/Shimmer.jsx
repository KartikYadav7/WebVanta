import { cn } from "@/lib/cn";

export function ShimmerBlock({ className }) {
  return <div className={cn("shimmer rounded-md", className)} />;
}

export function ReviewCardSkeleton() {
  return (
    <div className="flex flex-col h-full gap-5 p-6 panel sm:p-7" aria-hidden>
      <ShimmerBlock className="h-6 w-36 rounded-full" />
      <ShimmerBlock className="w-full h-4" />
      <ShimmerBlock className="w-5/6 h-4" />
      <ShimmerBlock className="w-2/3 h-4" />
      <div className="flex items-center gap-3 pt-4 mt-auto border-t border-line">
        <ShimmerBlock className="w-10 h-10 rounded-full" />
        <div className="flex-1">
          <ShimmerBlock className="w-28 h-4 mb-2" />
          <ShimmerBlock className="w-24 h-3" />
        </div>
      </div>
    </div>
  );
}
