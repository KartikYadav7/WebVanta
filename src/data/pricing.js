/**
 * PLACEHOLDER PRICES. Replace with live numbers from webvanta.sbs.
 * One-time = project build. Retainer = monthly maintenance / growth plan.
 */
export const tiers = [
  {
    id: "starter",
    name: "Starter",
    blurb: "A sharp, fast presence for a new business.",
    oneTime: { inr: 9999, usd: 129 },
    retainer: { inr: 2499, usd: 39 },
    features: ["Up to 5 custom pages", "Responsive + SEO basics", "Contact & WhatsApp button", "Full source code handover", "30-day support"],
  },
  {
    id: "business",
    name: "Business",
    blurb: "For growing companies that need more than brochure pages.",
    oneTime: { inr: 24999, usd: 299 },
    retainer: { inr: 7999, usd: 99 },
    featured: true,
    features: ["Custom design system", "CMS or admin dashboard", "GA4 + Search Console setup", "Speed & security audit", "90-day support SLA"],
  },
  {
    id: "ecommerce",
    name: "E-Commerce",
    blurb: "A store that sells, with checkout your customers trust.",
    oneTime: { inr: 59999, usd: 699 },
    retainer: { inr: 14999, usd: 179 },
    features: ["Catalog with SKU filters", "Razorpay / Stripe payments", "WhatsApp order checkout", "Inventory & order dashboard", "6-month support SLA"],
  },
];
