import { ArrowDown, ArrowUpRight, BriefcaseBusiness, Fingerprint, ScanEye, Search, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './HomeHeroSection.module.css';

const specialties = [
  { label: 'Surveillance', icon: ScanEye },
  { label: 'Background Checks', icon: Search },
  { label: 'Digital Forensics', icon: Fingerprint },
  { label: 'Corporate Intelligence', icon: BriefcaseBusiness },
];

export default function HomeHeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="home-hero-title">
      <div className={styles.intro}>
        <figure className={styles.fieldPhoto}>
          <div className={styles.photo}>
            <Image src="/Home/gd-1.jpg" alt="Investigator reviewing documents at his desk" fill sizes="(max-width: 700px) 115px, 15vw" loading="eager" />
          </div>
          <figcaption>Guna’s Hawkeye</figcaption>
        </figure>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Private detective agency</p>
          <h1 id="home-hero-title">Find the facts.<br />Move with clarity.</h1>
        </div>
      </div>

      <div className={styles.story}>
        <div className={styles.description}>
          <span className={styles.badge} aria-hidden="true"><ShieldCheck size={17} strokeWidth={1.5} /></span>
          <p>From surveillance to digital forensics, we uncover the facts with precision and discretion.</p>
        </div>
        <div className={styles.feature}>
          <div className={styles.photo}>
            <Image src="/Home/gd-2.jpg" alt="Investigation board with photos and documents" fill sizes="(max-width: 700px) 39vw, 28vw" loading="eager" />
          </div>
          <div className={styles.photo}>
            <Image src="/Home/gd-5.jpg" alt="Investigators examining evidence laid out on a desk" fill sizes="(max-width: 700px) 27vw, 17vw" loading="eager" />
          </div>
          <Link href="/contact" className={styles.consultation}>
            <ArrowUpRight aria-hidden="true" strokeWidth={1.15} />
            <span>Free<br />consultation</span>
          </Link>
        </div>
        <Link href="#services" className={styles.scroll}>
          <ArrowDown size={14} aria-hidden="true" /> Explore services
        </Link>
      </div>

      <ul className={styles.specialties} aria-label="Investigation services">
        {specialties.map(({ label, icon: Icon }) => (
          <li key={label}>
            <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
