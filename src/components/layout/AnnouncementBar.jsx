import { announcement } from "@/data/content";
import Marquee from "@/components/ui/Marquee";

/** Dark running banner above the navbar (Marketian-style offer strip). */
export default function AnnouncementBar() {
  return <Marquee variant="banner" items={announcement} speed={32} label="Announcements" />;
}
