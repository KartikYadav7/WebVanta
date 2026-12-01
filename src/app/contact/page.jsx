import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import Em from "@/components/ui/Em";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import { Suspense } from "react";

export const metadata = {
  title: "Contact Us | Webvanta",
  description:
    "Send a project brief to Webvanta and get a customised milestone roadmap within 24 hours. Reach us on WhatsApp, email or phone.",
};

export default function ContactPage() {
  return (
    <main className="py-10 sm:py-16">
      <Section id="contact-page">
        <PageHeader
          tag="Contact"
          title={
            <>
              Let’s build something <Em>extraordinary.</Em>
            </>
          }
          description="Send a structured brief and get a customised milestone roadmap within 24 hours."
          backHref="/"
        />

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
         <Suspense fallback={<div className="p-8 border rounded-panel border-line">Loading form...</div>}>
        <ContactForm />
      </Suspense>
          <ContactInfo />
        </div>
      </Section>
    </main>
  );
}