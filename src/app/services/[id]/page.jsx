import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/data/services";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import Em from "@/components/ui/Em";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import ServiceDetail from "@/components/services/ServiceDetail";
import ServiceReviews from "@/components/services/ServiceReviews";
import { getReviewsForService } from "@/data/reviews";
import { waLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return services.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const s = getService(id);
  if (!s) return { title: "Service" };
  return {
    title: s.title,
    description: s.blurb,
  };
}

export default async function ServicePage({ params }) {
  const { id } = await params;
  const s = getService(id);
  if (!s) notFound();

  const reviews = getReviewsForService(s.id);
  const related = services.filter((item) => item.id !== s.id).slice(0, 3);

  return (
    <main className="py-10 sm:py-16">
      <Section>
        <PageHeader
          tag={s.badge}
          title={
            <>
              {s.title}. <Em>Built properly.</Em>
            </>
          }
          description={s.blurb}
          backHref="/services"
          backLabel="← All services"
        />
        <ServiceDetail s={s} />
      </Section>

      <Section id="reviews" tone="surface">
        <ServiceReviews title={s.title} reviews={reviews} />
      </Section>

      {s.faqs?.length > 0 && (
        <Section>
          <h2 className="mb-6 text-3xl">Questions about {s.title}</h2>
          <Accordion items={s.faqs} />
        </Section>
      )}

      <Section tone="surface">
        <h2 className="mb-6 text-3xl">Also in the studio</h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {related.map((item) => (
            <li key={item.id}>
              <Link href={`/services/${item.id}`} className="flex flex-col h-full gap-2 p-5 panel panel-lift">
                <span className="text-sm text-muted">{item.emoji} {item.badge}</span>
                <span className="text-lg font-bold">{item.title}</span>
                <span className="text-sm text-muted">{item.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Button href={waLink(`Hello Webvanta, I'd like a quote for: ${s.title}.`)} external size="lg">
            Talk about {s.title} →
          </Button>
        </div>
      </Section>
    </main>
  );
}
