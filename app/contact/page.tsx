import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import PageMasthead from "@/components/PageMasthead";
import ServiceAreas from "@/components/ServiceAreas";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Guna’s Hawkeye about a private investigation in Tamil Nadu.",
};

export default function ContactPage() {
  return (
    <main>
      <PageMasthead
        label="Contact"
        title="Get in touch."
        description="Tell us what you need to find out. We’ll discuss whether an investigation can help and what the next step would involve."
      />
      <ServiceAreas />
      <ContactSection />
    </main>
  );
}
