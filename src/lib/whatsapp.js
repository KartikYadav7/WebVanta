import { siteConfig } from "@/config/site";

/** Build a wa.me deep link with a pre-filled message. */
export function waLink(message = "Hello Webvanta, I would like to discuss a project.") {
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailLink(subject, body) {
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
