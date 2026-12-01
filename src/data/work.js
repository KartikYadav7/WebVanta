/**
 * Portfolio. The live site lists 7 projects; add the remaining four here.
 * Drop screenshots in /public/images/work/ and set `image: "/images/work/xyz.jpg"`.
 */
export const workFilters = [
  { id: "all", label: "All" },
  { id: "branding", label: "Branding & Labels" },
  { id: "ecommerce", label: "E-Commerce" },
  { id: "crm", label: "CRM & Systems" },
  { id: "websites", label: "Websites & Apps" },
];

export const projects = [
  {
    id: "sparewallah", title: "SpareWallah", categories: ["ecommerce"], visual: 1,
    tags: ["E-Commerce", "WhatsApp"], kpi: "Inquiries multiplied",
    summary: "EV spare-parts catalog with vehicle-model filters.",
    result: "Customers find the right part in seconds, and direct WhatsApp inquiry volume multiplied.",
    built: ["Vehicle-model filtered parts catalog", "Direct WhatsApp inquiry flow", "Fast, SEO-ready product pages"],
  },
  {
    id: "sipora-water", title: "Sipora Water", categories: ["crm", "branding"], visual: 2,
    tags: ["Custom CRM", "Label design"], kpi: "Spreadsheets retired",
    summary: "Dispatch and ledger CRM plus the bottle label identity for a water plant.",
    result: "Daily dispatch and customer ledgers moved out of spreadsheets into one streamlined system.",
    built: ["Custom plant dispatch CRM", "Customer ledger tracking", "Packaged-water bottle label identity"],
  },
  {
    id: "chirag-consultancy", title: "Chirag Consultancy", categories: ["websites"], visual: 3,
    tags: ["Website", "Healthcare"], kpi: "Trust-first portal",
    summary: "Authority-building web portal for healthcare empanelment.",
    result: "Clinical clarity and compliance-grade trust from the first screen.",
    built: ["Authoritative healthcare advisory portal", "Clear empanelment inquiry flow", "Trust-first, clinical layout"],
  },
];
