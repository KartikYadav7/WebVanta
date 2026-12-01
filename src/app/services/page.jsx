import { services } from "@/data/services";
import Em from "@/components/ui/Em";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import ServiceCard from "@/components/services/ServiceCard";

export const metadata = {
  title: "All Services | Webvanta",
  description:
    "Every Webvanta service in one place: websites, stores, CRM/ERP, labels, packaging, SEO, ads and maintenance. Open any card for the full brief and client reviews.",
};

export default function AllServicesPage() {
  return (
    <main className="py-10 sm:py-16">
      <Section id="all-services">
        <PageHeader
          tag="Service catalog"
          title={
            <>
              Services that <Em>actually</Em> deliver.
            </>
          }
          description="Pick a service and open its full brief: scope, process, FAQs and what clients say."
          backHref="/#services"
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.id}>
              <ServiceCard s={s} />
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
