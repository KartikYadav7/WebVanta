import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Em from "@/components/ui/Em";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center">
      <Container className="flex flex-col items-center gap-6 text-center">
        <span className="eyebrow">Error 404</span>
        <h1 className="text-[clamp(2.8rem,6vw,5.1rem)] leading-[1.03] tracking-[-0.035em]">Page <Em>not found.</Em></h1>
        <p className="text-lg text-muted">That page took a day off. Let’s get you back.</p>
        <Button href="/" size="lg">Back to home →</Button>
      </Container>
    </main>
  );
}
