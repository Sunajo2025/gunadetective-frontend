import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import styles from './ContactSection.module.css';
import neon from './NeonBorder.module.css';

const contactEmail = 'contact@detectiveagency.com';
const contactPhone = process.env.CONTACT_PHONE?.trim();
const dialNumber = contactPhone?.replace(/[\s().-]/g, '') ?? '';
const hasPhone = /^\+[1-9]\d{6,14}$/.test(dialNumber);

export default function ContactSection() {
  return (
    <section id="contact" className={styles.banner} aria-labelledby="contact-title">
      <div className={styles.inner}>
        <div>
          <h2 id="contact-title">Talk to an investigator.</h2>
          <p>Confidential inquiries for personal and business matters.</p>
        </div>
        <a className={`${styles.contact} ${neon.border}`} href={hasPhone ? `tel:${dialNumber}` : `mailto:${contactEmail}`}>
          {hasPhone ? <Phone size={19} aria-hidden="true" /> : <Mail size={19} aria-hidden="true" />}
          <span>
            <span className={styles.action}>{hasPhone ? 'Call us' : 'Email us'}</span>
            <span className={styles.destination}>{hasPhone ? contactPhone : contactEmail}</span>
          </span>
          <ArrowUpRight className={styles.arrow} size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
