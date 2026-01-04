import ContactSection from "@/components/ContactSection";
import Header from "@/components/Header";
import AvailableLocationsSection from "@/components/Services/AvailableLocationsSection";
import DetectiveServicesIntro from "@/components/Services/DetectiveServicesIntro";
import LoyaltyTestInvestigationSection from "@/components/Services/PreMatrimonialInvestigationSection";
import ServiceHeroSection from "@/components/Services/ServiceHeroSection";
import ServiceSectionSurveillance from "@/components/Services/ServiceSection_Surveillance";
import WhyChooseUsSection from "@/components/Services/WhyChooseUsSection";

export default function ServicePage() {
  return (
    <>
    <Header/>
     <ServiceHeroSection/>
     <DetectiveServicesIntro/>
     <ServiceSectionSurveillance/>
     <AvailableLocationsSection/>
     <LoyaltyTestInvestigationSection/>
     <WhyChooseUsSection/>
     <ContactSection/>
    </>
  );
}
