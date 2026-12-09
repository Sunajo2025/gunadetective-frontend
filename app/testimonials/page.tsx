import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import PageMasthead from "@/components/PageMasthead";
import styles from "@/components/InteriorPage.module.css";

export const metadata: Metadata = { title: "Testimonials" };

export default function TestimonialsPage() {
  return (
    <main>
      <PageMasthead
        label="Client feedback"
        title="Testimonials."
        description="Client testimonials haven’t been published on this site yet."
      />
      <section className={styles.paper} aria-labelledby="testimonials-approach-title">
        <div className={styles.inner}>
          <h2 id="testimonials-approach-title">What to expect when you contact us</h2>
          <p className={styles.copy}>
            Learn how we define the scope, gather relevant evidence, and walk you through the findings.
          </p>
          <Link href="/#investigation-options-title" className={styles.textLink}>
            Read about our approach <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <ContactSection />
    </main>
  );
}
