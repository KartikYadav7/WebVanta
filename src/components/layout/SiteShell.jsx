import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Footer from "@/components/layout/Footer";
import MobileCtaBar from "@/components/layout/MobileCtaBar";
import Navbar from "@/components/layout/Navbar";

/** Shared chrome for every route so inner pages keep nav, footer, and theme. */
export default function SiteShell({ children }) {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      {children}
      <Footer />
      <MobileCtaBar />
    </>
  );
}
