import { reviews } from "@/data/reviews";
import Avatar from "@/components/ui/Avatar";
import Em from "@/components/ui/Em";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import SeeAllLink from "@/components/ui/SeeAllLink";
import Slider from "@/components/ui/Slider";

const featured = reviews.filter((t) => t.type === "text").slice(0, 6);

export default function Testimonials() {
  return (
    <Section id="reviews" tone="surface">
      <div className="flex flex-col justify-between gap-4 mb-6 sm:mb-8 md:flex-row md:items-end">
        <SectionHeader
          className="mb-0"
          tag="Verified production feedback"
          title={
            <>
              Trusted by founders & <Em>operations teams.</Em>
            </>
          }
        />

        <SeeAllLink href="/reviews">See all reviews →</SeeAllLink>
      </div>

      <Slider label="Client testimonials" itemClassName="w-[86%] sm:w-[400px]">
        {featured.map((t) => (
          <figure key={t.id} className="flex flex-col h-full gap-5 panel p-7">
            <span className="self-start font-semibold tag bg-brand-soft text-brand">{t.metric}</span>
            <blockquote className="text-[1.02rem]">“{t.quote}”</blockquote>
            <figcaption className="flex items-center gap-3 pt-4 mt-auto border-t border-line">
              <Avatar name={t.initials} size={42} />
              <div className="leading-tight">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-muted">{t.company}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </Slider>
    </Section>
  );
}
