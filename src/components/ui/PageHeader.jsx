import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";

export default function PageHeader({
  tag,
  title,
  description,
  backHref = "/#top",
  backLabel = "← Back to home",
}) {
  return (
    <div className="flex flex-col justify-between gap-4 mb-8 sm:flex-row sm:items-end">
      <SectionHeader className="mb-0" tag={tag} title={title} description={description} />
      <Button href={backHref} variant="secondary" className="self-start shrink-0">
        {backLabel}
      </Button>
    </div>
  );
}
