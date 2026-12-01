import { cn } from "@/lib/cn";
import Reveal from "./Reveal";

export default function SectionHeader({ tag, title, description, action, center = false, inverse = false, className }) {
  return (
    <Reveal className={cn("mb-12 flex flex-wrap gap-6", center ? "flex-col items-center text-center" : "items-end justify-between", className)}>
      <div className={cn("flex flex-col", center && "items-center")}>
        {tag && <span className={cn("section-tag", inverse && "text-paper/60")}>{tag}</span>}
        <h2 className={cn("text-[clamp(2rem,4vw,3.2rem)] leading-[1.08] tracking-[-0.03em]", center ? "max-w-[20ch]" : "max-w-[18ch]")}>{title}</h2>
        {description && <p className={cn("mt-4 max-w-[52ch] text-base", inverse ? "text-paper/70" : "text-muted")}>{description}</p>}
      </div>
      {action}
    </Reveal>
  );
}
