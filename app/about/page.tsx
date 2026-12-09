import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import PageMasthead from "@/components/PageMasthead";
import styles from "@/components/InteriorPage.module.css";

export const metadata: Metadata = {
  title: "About us",
  description: "Meet Guna’s Hawkeye Detective & Security Solutions and learn how we approach private investigations.",
};

const principles = [
  { title: "Discretion", description: "We handle sensitive information with care throughout the investigation." },
  { title: "Clear scope", description: "We agree on the questions and what evidence may be available before work begins." },
  { title: "Evidence-based reporting", description: "We explain what the findings support and where questions remain." },
];

export default function AboutPage() {
  return (
    <main>
      <PageMasthead
        label="About us"
        title="Meet Guna’s Hawkeye."
        description="We help individuals and businesses in Tamil Nadu get clear answers through confidential, evidence-based investigations."
      />
      <section className={styles.paper} aria-labelledby="about-approach-title">
        <div className={`${styles.inner} ${styles.editorial}`}>
          <div>
            <h2 id="about-approach-title">How we work</h2>
            <p className={styles.copy}>
              Our work spans personal and corporate matters, from background verification to
              surveillance and reviewing digital evidence.
            </p>
            <Link href="/services" className={styles.textLink}>
              Explore our services <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul className={styles.features}>
            {principles.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactSection />
    </main>
  );
}
