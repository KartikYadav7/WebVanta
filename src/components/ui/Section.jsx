import { cn } from "@/lib/cn";
import Container from "./Container";

const tones = { white: "", surface: "bg-surface border-y border-line", ink: "bg-ink text-paper" };

/** Page section: 92px vertical rhythm, optional tone, anchor id. */
export default function Section({ id, tone = "white", className, containerClassName, children }) {
  return (
    <section id={id} className={cn("py-16 md:py-[92px]", tones[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
