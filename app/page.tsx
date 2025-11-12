import ContactSection from "@/components/ContactSection";
import Header from "@/components/Header";
import DetectiveServicesSection from "@/components/Home/DetectiveServicesSection";
import HomeHeroSection from "@/components/Home/HomeHeroSection";

export default function Home() {
  return (
    <>
    <Header/>
     <HomeHeroSection/>
     <DetectiveServicesSection/>
     <ContactSection/>
    </>
  );
}
