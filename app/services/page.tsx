import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import DetectiveServicesSection from "@/components/Home/DetectiveServicesSection";
import PageMasthead from "@/components/PageMasthead";
import ServiceAreas from "@/components/ServiceAreas";
import InvestigationDetails from "@/components/Services/InvestigationDetails";

export const metadata: Metadata = {
  title: "Investigation services",
  description: "Explore surveillance, background verification, digital forensics, and private investigation services.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageMasthead
        label="Our services"
        title="Private investigation services."
        description="Find the right support for a personal matter or business concern. We agree on the scope with you and explain what the evidence shows."
      />
      <DetectiveServicesSection detailsHref="#service-details" />
      <ServiceAreas />
      <InvestigationDetails />
      <ContactSection />
    </main>
  );
}
