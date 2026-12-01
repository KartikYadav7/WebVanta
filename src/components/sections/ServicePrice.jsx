"use client";

import { usePreferences } from "@/context/PreferencesContext";
import { formatPrice } from "@/lib/format";

/** Small client island so the Services slider markup can stay a Server Component. */
export default function ServicePrice({ price }) {
  const { currency } = usePreferences();
  return (
    <p className="text-[0.82rem] text-muted">
      from <span className="text-lg font-bold tracking-[-0.02em] text-ink">{formatPrice(price, currency)}</span>
    </p>
  );
}
