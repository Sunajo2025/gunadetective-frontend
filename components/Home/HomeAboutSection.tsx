import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './HomeAboutSection.module.css';

export default function HomeAboutSection() {
  return (
    <section className={styles.about} aria-labelledby="home-about-title">
      <div className={styles.layout}>
        <p className={styles.label}>About Guna’s Hawkeye</p>

        <h2 id="home-about-title" className={styles.heading}>
          Evidence you can act on.{' '}
          <span>Discretion from the first conversation.</span>
        </h2>

        <div className={styles.photo}>
          <Image
            src="/Home/gd-4.jpg"
            alt="An investigator studying a board of photos and case documents"
            fill
            sizes="(max-width: 700px) 95vw, 74vw"
          />
        </div>

        <div className={styles.details}>
          <p>
            Our investigators help individuals and businesses in Tamil Nadu get clear answers through
            confidential, evidence-based investigations.
          </p>
          <Link href="/about" className={styles.link}>
            <ArrowUpRight size={17} aria-hidden="true" />
            Get to know us
          </Link>
        </div>
      </div>
    </section>
  );
}
