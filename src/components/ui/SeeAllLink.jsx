import Link from "next/link";
import { cn } from "@/lib/cn";

export default function SeeAllLink({ href, children, className }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border-2 border-ink bg-paper px-4 py-2.5 text-sm font-bold text-ink shadow-[0_3px_0_rgb(var(--ink))] transition-transform hover:-translate-y-0.5 active:translate-y-0 md:self-auto",
        className
      )}
    >
      {children}
    </Link>
  );
}
