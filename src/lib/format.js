/** Format a { inr, usd } price object for the active currency. */
export function formatPrice(price, currency = "INR") {
  if (!price) return "";
  const isInr = currency === "INR";
  return new Intl.NumberFormat(isInr ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(isInr ? price.inr : price.usd);
}
