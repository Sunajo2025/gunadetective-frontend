import ContactSection from "@/components/ContactSection";
import DetectiveServicesSection from "@/components/Home/DetectiveServicesSection";
import HomeAboutSection from "@/components/Home/HomeAboutSection";
import HomeHeroSection from "@/components/Home/HomeHeroSection";
import InvestigationShowcase from "@/components/Home/InvestigationShowcase";
import InvestigationOptions from "@/components/Home/InvestigationOptions";

export default function Home() {
  return (
    <main>
      <HomeHeroSection />
      <HomeAboutSection />
      <DetectiveServicesSection />
      <InvestigationShowcase />
      <InvestigationOptions />
      <ContactSection />
    </main>
  );
}
