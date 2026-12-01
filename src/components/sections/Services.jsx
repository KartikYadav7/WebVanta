import { services } from "@/data/services";
import ServiceCard from "@/components/services/ServiceCard";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import SeeAllLink from "@/components/ui/SeeAllLink";
import Slider from "@/components/ui/Slider";
import Em from "@/components/ui/Em";

export default function Services() {
  return (
    <Section id="services" containerClassName="overflow-visible">
      <div className="flex flex-col justify-between gap-4 mb-6 sm:mb-8 md:flex-row md:items-end">
        <SectionHeader
          className="mb-0"
          tag="What we build"
          title={
            <>
              Services that <Em>actually</Em> deliver.
            </>
          }
          description="Eight disciplines under one roof. Slide through, pick one, or bundle a few below."
        />

        <SeeAllLink href="/services">See all services →</SeeAllLink>
      </div>

      <Slider
        label="Webvanta services"
        itemClassName="w-[82%] max-w-[340px] sm:w-[340px] md:w-[360px]"
      >
        {services.map((s) => (
          <ServiceCard key={s.id} s={s} />
        ))}
      </Slider>
    </Section>
  );
}