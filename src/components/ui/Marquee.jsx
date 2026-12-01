import { cn } from "@/lib/cn";

const itemStyles = {
  text: "text-[0.95rem] font-semibold tracking-[0.04em] text-logo",
  pill: "tag gap-1.5 px-4 py-2 text-[0.9rem] font-semibold bg-paper",
  banner: "text-[0.82rem] font-medium text-paper",
};
const wrapStyles = {
  text: "border-b border-line bg-surface py-7",
  pill: "border-b border-line bg-paper py-5",
  banner: "bg-ink py-2.5",
};

/**
 * Infinite ticker. Content is duplicated for a seamless loop; the 2nd copy is aria-hidden.
 * variant: "text" (client logos) | "pill" (service tags) | "banner" (dark announcement strip)
 */
export default function Marquee({ items, variant = "text", reverse = false, speed = 28, label, className }) {
  const group = (hidden) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((item) => (
        <li key={item} className={cn("flex items-center gap-10 whitespace-nowrap", itemStyles[variant])}>
          {item}
          {variant === "banner" && <span aria-hidden className="text-paper/40">✦</span>}
        </li>
      ))}
    </ul>
  );
  return (
    <div aria-label={label} className={cn("group overflow-hidden", wrapStyles[variant], className)}>
      <div
        style={{ animationDuration: `${speed}s` }}
        className={cn("flex w-max group-hover:[animation-play-state:paused] motion-reduce:animate-none", reverse ? "animate-marquee-rev" : "animate-marquee")}
      >
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
