import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";

/** Sticky bottom CTA, below the lg breakpoint only (Marketian "Enroll now" bar). */
export default function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/90 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-[14px] lg:hidden">
      <Button href={waLink()} external className="w-full">
        <MessageCircle aria-hidden className="h-4 w-4" /> Chat on WhatsApp
      </Button>
    </div>
  );
}
