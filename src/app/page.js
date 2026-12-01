import { siteConfig } from "@/config/site";
import { bannerMarquee, clientMarquee, tagMarquee } from "@/data/content";
import Bundle from "@/components/sections/Bundle";
import CodeLab from "@/components/sections/CodeLab";
import Contact from "@/components/sections/Contact";
import Desk from "@/components/sections/Desk";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import Hero from "@/components/sections/Hero";
import Packages from "@/components/sections/Packages";
import Quiz from "@/components/sections/Quiz";
import Services from "@/components/sections/Services";
import Stats from "@/components/sections/Stats";
import Team from "@/components/sections/Team";
import TechStack from "@/components/sections/TechStack";
import Testimonials from "@/components/sections/Testimonials";
import Versus from "@/components/sections/Versus";
import Why from "@/components/sections/Why";
import Work from "@/components/sections/Work";
import Workflow from "@/components/sections/Workflow";
import Marquee from "@/components/ui/Marquee";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  telephone: siteConfig.contact.phone,
  email: siteConfig.contact.email,
  address: { "@type": "PostalAddress", addressLocality: "Hapur", addressRegion: "Uttar Pradesh", postalCode: "245101", addressCountry: "IN" },
  sameAs: Object.values(siteConfig.social),
};

/** Page = ordered list of sections. Reorder, add or remove here. */
export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main>
        <Hero />
        <Marquee variant="pill" items={tagMarquee} speed={40} label="What we build" />
        <Marquee variant="banner" reverse items={bannerMarquee} speed={36} className="border-b border-ink" />
        <Stats />
        <Marquee variant="text" items={clientMarquee} label="Clients and tools" />
        <Services />
        <Bundle />
        {/* <Quiz /> */}
        <Work />
        <Versus />
        <Workflow />
        <CodeLab />
        <Why />
        {/* <Team />
        <Packages /> */}
        <Testimonials />
        <Desk />
        <TechStack />
        <Faq />
        <Contact />
        <FinalCta />
      </main>
    </>
  );
}
