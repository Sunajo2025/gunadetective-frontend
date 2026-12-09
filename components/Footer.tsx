import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import styles from './Footer.module.css';

const linkGroups = [
  {
    title: 'Company',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About us', href: '/about' },
      { label: 'Our approach', href: '/#investigation-options-title' },
    ],
  },
  {
    title: 'Investigations',
    links: [
      { label: 'All services', href: '/services' },
      { label: 'Pre-matrimonial', href: '/services#pre-matrimonial-investigation' },
      { label: 'Post-matrimonial', href: '/services#post-matrimonial-investigation' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <nav className={styles.navigation} aria-label="Footer navigation">
            {linkGroups.map(({ title, links }) => (
              <div key={title}>
                <h2 className={styles.label}>{title}</h2>
                <ul>
                  {links.map(({ label, href }) => (
                    <li key={href}><Link href={href}>{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className={styles.contact}>
            <p className={styles.label}>Confidential inquiries</p>
            <Link href="/contact#contact" className={styles.contactLink}>
              Discuss your case <ArrowUpRight aria-hidden="true" strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        <div className={styles.brandRow}>
          <Link href="/" className={styles.wordmark}>Guna Detective<span>.</span></Link>
          <p className={styles.location}>Guna’s Hawkeye Detective &amp; Security Solutions<br />Tamil Nadu, India</p>
        </div>

        <p className={styles.copyright}>© {new Date().getFullYear()} Guna’s Hawkeye. All rights reserved.</p>
      </div>
    </footer>
  );
}
