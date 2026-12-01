/** Single source of truth for brand, contact details and navigation. */
export const siteConfig = {
  name: "Webvanta",
  tagline: "Digital & Brand Studio",
  url: "https://webvanta.sbs",
  title: "Webvanta | Websites, E-Commerce, Custom CRM/ERP & Label Design Studio in India",
  description:
    "Webvanta builds hand-coded websites, e-commerce stores, custom CRM/ERP software and print-ready label & logo design for ambitious businesses across Delhi NCR, India and worldwide.",
  location: "Hapur, Delhi NCR, Uttar Pradesh 245101, India",
  hours: "Mon – Sat, 10:00 AM – 8:00 PM IST",
  contact: {
    whatsapp: "917668133191", // international format, no "+"
    phone: "+91 7668133191",
    email: "lakshyasharma2601@gmail.com", // TODO: replace with a branded address (e.g. hello@webvanta.sbs)
  },
  social: {
    instagram: "https://www.instagram.com/webvanta.tech",
    github: "https://github.com/lakshyasharma26",
    // linkedin: "https://www.linkedin.com/company/...", // add the real URL, then render it in Footer
  },
  nav: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Reviews", href: "/reviews" },
    // { label: "Pricing", href: "/pricing" },
    // { label: "Team", href: "/team" },
    { label: "Contact", href: "/contact" },
    // { label: "FAQ", href: "/faq" },
  ],
};
