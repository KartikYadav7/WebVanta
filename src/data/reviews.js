/** Client reviews. `services` lists the service ids a review is attached to (shown on /services/[id]). `type` is "text" | "video". Add more entries; the archive paginates them. */

export const reviewFilters = [
  { id: "all", label: "All" },
  { id: "text", label: "Text" },
  { id: "video", label: "Video reels" },
];

/** PLACEHOLDER clip. Replace `videoSrc` per review (ideally vertical 9:16 MP4) once real videos exist. */
const SAMPLE_VIDEO = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

export const reviews = [
  {
    id: "sparewallah-ops",
    services: ["ecommerce", "websites"],
    type: "text",
    quote:
      "Webvanta structured the SpareWallah catalog with vehicle model filters. Customers locate EV parts in seconds, and our WhatsApp inquiries multiplied.",
    name: "Automotive Operations",
    company: "SpareWallah Platform",
    initials: "SW",
    metric: "WhatsApp inquiries multiplied",
  },
  {
    id: "sipora-ops",
    services: ["crm-erp", "label-logo"],
    type: "text",
    quote:
      "Our daily dispatch and customer ledgers were cluttered in spreadsheets. The custom CRM and bottle label identity streamlined our entire operation.",
    name: "Plant Operations Team",
    company: "Sipora Water Solutions",
    initials: "SP",
    metric: "CRM + label identity",
  },
  {
    id: "chirag-advisory",
    services: ["websites"],
    type: "text",
    quote:
      "Healthcare empanelment inquiries need clinical clarity and strict compliance trust. Webvanta delivered a clean, authority-building portal.",
    name: "Healthcare Advisory",
    company: "Chirag Consultancy",
    initials: "CC",
    metric: "Authority-grade portal",
  },
  {
    id: "sparewallah-video",
    services: ["ecommerce"],
    type: "video",
    quote: "Walkthrough of the filtered catalog and WhatsApp inquiry flow going live.",
    name: "Founder walkthrough",
    company: "SpareWallah Platform",
    initials: "SW",
    metric: "Video review",
    videoSrc: SAMPLE_VIDEO,
  },
  {
    id: "sipora-video",
    services: ["crm-erp"],
    type: "video",
    quote: "Plant team showing dispatch moving out of Excel into the CRM.",
    name: "Operations walkthrough",
    company: "Sipora Water Solutions",
    initials: "SP",
    metric: "Video review",
    videoSrc: SAMPLE_VIDEO,
  },
  {
    id: "label-studio",
    services: ["label-logo"],
    type: "text",
    quote:
      "The bottle label looked homemade before. Print-ready files landed on time and the shelf presence finally matches the product.",
    name: "Brand lead",
    company: "Sipora Water Solutions",
    initials: "BL",
    metric: "Print-ready first pass",
  },
  {
    id: "seo-growth",
    services: ["seo"],
    type: "text",
    quote:
      "Technical SEO and Search Console were set up without the usual agency fog. Rankings moved, and the monthly report actually makes sense.",
    name: "Growth lead",
    company: "Chirag Consultancy",
    initials: "GL",
    metric: "Clearer search pipeline",
  },
  {
    id: "store-launch-video",
    services: ["ecommerce"],
    type: "video",
    quote: "Unboxing the live store: filters, checkout, and WhatsApp orders in one pass.",
    name: "Launch recap",
    company: "SpareWallah Platform",
    initials: "LR",
    metric: "Video review",
    videoSrc: SAMPLE_VIDEO,
  },
  {
    id: "maintenance-sla",
    services: ["maintenance"],
    type: "text",
    quote:
      "Launch day was day one, not goodbye. Updates, backups and a 24-hour reply window meant we stopped babysitting the site.",
    name: "Ops manager",
    company: "Regional manufacturer",
    initials: "OM",
    metric: "24h SLA, kept",
  },
  {
    id: "packaging-prepress",
    services: ["packaging"],
    type: "text",
    quote:
      "Nobody said ‘the colours look different’ at press. Dielines and CMYK proofing saved a reprint we could not afford.",
    name: "Production head",
    company: "FMCG brand",
    initials: "PH",
    metric: "Clean press run",
  },
  {
    id: "founder-desk-video",
    services: ["websites"],
    type: "video",
    quote: "Talking to the people who actually build it — no account-manager relay.",
    name: "Client call recap",
    company: "Startup founder",
    initials: "SF",
    metric: "Video review",
    videoSrc: SAMPLE_VIDEO,
  },
  {
    id: "erp-roles",
    services: ["crm-erp"],
    type: "text",
    quote:
      "Role-based access and GST billing replaced a pile of shared spreadsheets. Dispatch finally has a source of truth.",
    name: "Plant controller",
    company: "Sipora Water Solutions",
    initials: "PC",
    metric: "Spreadsheet retired",
  },
  {
    id: "ads-creative",
    services: ["marketing"],
    type: "text",
    quote:
      "Social and ads creative that actually stopped the scroll. We stopped screenshotting competitors and started getting screenshotted.",
    name: "Marketing lead",
    company: "D2C brand",
    initials: "ML",
    metric: "Scroll-stopper creative",
  },
  {
    id: "handover-ip",
    services: ["websites"],
    type: "text",
    quote:
      "Git repo, vector files, server access — all ours at handover. No ‘source available on request’ nonsense.",
    name: "Technical founder",
    company: "Healthcare advisory",
    initials: "TF",
    metric: "100% IP ownership",
  },
  {
    id: "crm-demo-video",
    services: ["crm-erp"],
    type: "video",
    quote: "Five-minute tour of ledgers, dispatch, and roles after go-live.",
    name: "Systems demo",
    company: "Sipora Water Solutions",
    initials: "SD",
    metric: "Video review",
    videoSrc: SAMPLE_VIDEO,
  },
  {
    id: "label-video",
    services: ["label-logo"],
    type: "video",
    quote: "Shelf test: the new bottle label next to the old one.",
    name: "Brand walkthrough",
    company: "Sipora Water Solutions",
    initials: "BW",
    metric: "Video review",
    videoSrc: SAMPLE_VIDEO,
  },
  {
    id: "packaging-video",
    services: ["packaging"],
    type: "video",
    quote: "Press check: dielines, CMYK proofs and the first clean run.",
    name: "Press-floor recap",
    company: "FMCG brand",
    initials: "PF",
    metric: "Video review",
    videoSrc: SAMPLE_VIDEO,
  },
  {
    id: "seo-video",
    services: ["seo"],
    type: "video",
    quote: "Search Console walkthrough three months after the technical SEO pass.",
    name: "Growth recap",
    company: "Chirag Consultancy",
    initials: "GR",
    metric: "Video review",
    videoSrc: SAMPLE_VIDEO,
  },
  {
    id: "marketing-video",
    services: ["marketing"],
    type: "video",
    quote: "Reviewing the first month of ad creative and what moved the numbers.",
    name: "Marketing recap",
    company: "D2C brand",
    initials: "MR",
    metric: "Video review",
    videoSrc: SAMPLE_VIDEO,
  },
  {
    id: "maintenance-video",
    services: ["maintenance"],
    type: "video",
    quote: "What the 24-hour reply window looks like in practice.",
    name: "Ops check-in",
    company: "Regional manufacturer",
    initials: "OC",
    metric: "Video review",
    videoSrc: SAMPLE_VIDEO,
  },
];

export function getReviewType(review) {
  if (review.type) return review.type;
  if (review.videoUrl || review.videoSrc) return "video";
  return "text";
}

export function filterReviews(list, filterId) {
  if (filterId === "all") return list;
  return list.filter((item) => getReviewType(item) === filterId);
}

export function getReviewsForService(serviceId) {
  return reviews.filter((r) => r.services?.includes(serviceId));
}

export const videoReviews = reviews.filter((r) => getReviewType(r) === "video");
