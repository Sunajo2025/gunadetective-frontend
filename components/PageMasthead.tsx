import { Allura } from 'next/font/google';
import styles from './PageMasthead.module.css';

const allura = Allura({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  preload: false,
});

type PageMastheadProps = {
  label: string;
  title: string;
  description: string;
};

export default function PageMasthead({ label, title, description }: PageMastheadProps) {
  return (
    <section className={styles.masthead} aria-labelledby="page-title">
      <div className={styles.inner}>
        <p className={`${styles.scriptLabel} ${allura.className}`}>{label}</p>
        <h1 id="page-title">{title}</h1>
        <p className={styles.lede}>{description}</p>
      </div>
    </section>
  );
}
