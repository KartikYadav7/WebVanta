"use client";

import { useState,useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { budgets } from "@/data/content";
import { services } from "@/data/services";
import { mailLink, waLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";

const timelines = ["ASAP (under 2 weeks)", "Within 1–2 months", "Flexible"];

const initial = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: services[0].title,
  budget: budgets[1],
  timeline: timelines[1],
  message: "",
};

function Field({ label, id, required, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {required && <span className="text-brand"> *</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

const buildMessage = (v) =>
  [
    "Hello Webvanta, I'd like to start a project.",
    `Name: ${v.name}`,
    v.company && `Company: ${v.company}`,
    `Email: ${v.email}`,
    `Phone: ${v.phone}`,
    `Service: ${v.service}`,
    `Budget: ${v.budget}`,
    `Timeline: ${v.timeline}`,
    `Scope: ${v.message}`,
  ]
    .filter(Boolean)
    .join("\n");

export default function ContactForm() {
 const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");

  const getMatchedService = (param) => {
    if (!param) return services[0].title;
    const found = services.find(
      (s) => s.id === param || s.title.toLowerCase() === param.toLowerCase()
    );
    return found ? found.title : services[0].title;
  };

  const [values, setValues] = useState(() => ({
    ...initial,
    service: getMatchedService(serviceParam),
  }));
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  // Sync if the URL query param changes after initial mount
  useEffect(() => {
    if (serviceParam) {
      setValues((v) => ({ ...v, service: getMatchedService(serviceParam) }));
    }
  }, [serviceParam]);
  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    setSent(false);
  };
  const pick = (key, value) => () => setValues((v) => ({ ...v, [key]: value }));

  function validate() {
    const e = {};
    if (!values.name.trim()) e.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = "Enter a valid email address.";
    if (values.phone.replace(/\D/g, "").length < 8) e.phone = "Enter a WhatsApp / phone number.";
    if (values.message.trim().length < 10) e.message = "Add a line or two about your project.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const submit = (channel) => (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const msg = buildMessage(values);
    const href = channel === "wa" ? waLink(msg) : mailLink(`Project brief: ${values.service}`, msg);
    window.open(href, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <form
      noValidate
      onSubmit={submit("wa")}
      className="grid gap-5 p-6 border panel rounded-panel border-line bg-paper shadow-panel md:p-8"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Full name" id="c-name" required error={errors.name}>
          <input id="c-name" className="field" value={values.name} onChange={set("name")} autoComplete="name" />
        </Field>
        <Field label="Business / company" id="c-company">
          <input id="c-company" className="field" value={values.company} onChange={set("company")} autoComplete="organization" />
        </Field>
        <Field label="Email" id="c-email" required error={errors.email}>
          <input id="c-email" type="email" className="field" value={values.email} onChange={set("email")} autoComplete="email" />
        </Field>
        <Field label="WhatsApp / phone" id="c-phone" required error={errors.phone}>
          <input id="c-phone" type="tel" className="field" value={values.phone} onChange={set("phone")} autoComplete="tel" />
        </Field>
        <Field label="Service" id="c-service">
          <select id="c-service" className="field" value={values.service} onChange={set("service")}>
            {services.map((s) => (
              <option key={s.id}>{s.title}</option>
            ))}
          </select>
        </Field>
        <Field label="Timeline" id="c-timeline">
          <select id="c-timeline" className="field" value={values.timeline} onChange={set("timeline")}>
            {timelines.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold">Estimated budget</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Estimated budget">
          {budgets.map((b) => (
            <button key={b} type="button" aria-pressed={values.budget === b} onClick={pick("budget", b)} className="pill">
              {b}
            </button>
          ))}
        </div>
      </div>

      <Field label="Project scope & key features" id="c-message" required error={errors.message}>
        <textarea id="c-message" rows={5} className="field" value={values.message} onChange={set("message")} />
      </Field>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" size="lg">
          Send via WhatsApp →
        </Button>
        <Button type="button" variant="secondary" size="lg" onClick={submit("mail")}>
          Send by email
        </Button>
      </div>

      <p
        aria-live="polite"
        className={
          sent
            ? "rounded-soft border border-[#a7f3d0] bg-[#ecfdf5] px-4 py-3 text-sm font-medium text-[#065f46] dark:border-[#14532d] dark:bg-[#052e16] dark:text-[#6ee7b7]"
            : "text-sm text-muted"
        }
      >
        {sent
          ? "Opened in a new tab. If nothing happened, message us directly on WhatsApp."
          : "We reply within 24 hours. No spam, no obligation."}
      </p>
    </form>
  );
}