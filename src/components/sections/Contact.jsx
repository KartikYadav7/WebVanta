"use client";

import { useState } from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { budgets } from "@/data/content";
import { services } from "@/data/services";
import { mailLink, waLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";
import Em from "@/components/ui/Em";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

const initial = { name: "", company: "", email: "", phone: "", service: services[0].title, budget: budgets[1], message: "" };

function Field({ label, id, required, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">{label}{required && <span className="text-brand"> *</span>}</label>
      {children}
      {error && <p role="alert" className="text-sm font-medium text-red-600">{error}</p>}
    </div>
  );
}

const buildMessage = (v) =>
  ["Hello Webvanta, I'd like to start a project.", `Name: ${v.name}`, v.company && `Company: ${v.company}`, `Email: ${v.email}`, `Phone: ${v.phone}`, `Service: ${v.service}`, `Budget: ${v.budget}`, `Scope: ${v.message}`]
    .filter(Boolean).join("\n");

export default function Contact() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  function validate() {
    const e = {};
    if (!values.name.trim()) e.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = "Enter a valid email address.";
    if (values.phone.replace(/\D/g, "").length < 8) e.phone = "Enter a WhatsApp / phone number.";
    if (values.message.trim().length < 10) e.message = "Add a line or two about your project.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const submit = (kind) => (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const msg = buildMessage(values);
    window.open(kind === "wa" ? waLink(msg) : mailLink(`Project brief: ${values.service}`, msg), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <Section id="contact" tone="surface">
      <SectionHeader tag="Contact" title={<>Let’s build something <Em>extraordinary.</Em></>} description="Send a structured brief and get a customised milestone roadmap within 24 hours." />
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
        <form noValidate onSubmit={submit("wa")} className="panel grid gap-5 rounded-panel p-6 shadow-panel md:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Full name" id="c-name" required error={errors.name}><input id="c-name" className="field" value={values.name} onChange={set("name")} autoComplete="name" /></Field>
            <Field label="Business / company" id="c-company"><input id="c-company" className="field" value={values.company} onChange={set("company")} autoComplete="organization" /></Field>
            <Field label="Email" id="c-email" required error={errors.email}><input id="c-email" type="email" className="field" value={values.email} onChange={set("email")} autoComplete="email" /></Field>
            <Field label="WhatsApp / phone" id="c-phone" required error={errors.phone}><input id="c-phone" type="tel" className="field" value={values.phone} onChange={set("phone")} autoComplete="tel" /></Field>
            <Field label="Service" id="c-service">
              <select id="c-service" className="field" value={values.service} onChange={set("service")}>{services.map((s) => <option key={s.id}>{s.title}</option>)}</select>
            </Field>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold">Estimated budget</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Estimated budget">
              {budgets.map((b) => <button key={b} type="button" aria-pressed={values.budget === b} onClick={() => setValues((v) => ({ ...v, budget: b }))} className="pill">{b}</button>)}
            </div>
          </div>
          <Field label="Project scope & key features" id="c-message" required error={errors.message}>
            <textarea id="c-message" rows={5} className="field" value={values.message} onChange={set("message")} />
          </Field>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">Send via WhatsApp →</Button>
            <Button type="button" variant="secondary" size="lg" onClick={submit("mail")}>Send by email</Button>
          </div>
          <p aria-live="polite" className={sent ? "rounded-soft border border-[#a7f3d0] bg-[#ecfdf5] px-4 py-3 text-sm font-medium text-[#065f46]" : "text-sm text-muted"}>
            {sent ? "Opened in a new tab. If nothing happened, message us directly on WhatsApp." : "We reply within 24 hours. No spam, no obligation."}
          </p>
        </form>
        <aside className="flex flex-col gap-4">
          <div className="panel rounded-panel bg-ink p-6 text-paper">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-paper/60">Fastest reply</p>
            <p className="mb-1 mt-1 text-2xl font-bold">WhatsApp desk</p>
            <p className="mb-4 text-paper/70">{siteConfig.contact.phone}</p>
            <Button variant="light" href={waLink()} external className="w-full">Chat now</Button>
          </div>
          <div className="panel flex flex-col gap-3 p-6 text-sm">
            <p className="flex items-start gap-3"><MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />{siteConfig.location}</p>
            <p className="flex items-start gap-3"><Clock aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />{siteConfig.hours} (24/7 cloud SLA)</p>
            <p className="flex items-start gap-3"><Phone aria-hidden className="mt-0.5 h-4 w-4 shrink-0" /><a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="underline">{siteConfig.contact.phone}</a></p>
            <a href="https://maps.google.com/?q=Hapur,Uttar+Pradesh,India" target="_blank" rel="noopener noreferrer" className="font-semibold underline">Open on Google Maps</a>
          </div>
        </aside>
      </div>
    </Section>
  );
}
