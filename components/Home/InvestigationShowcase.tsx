import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './InvestigationShowcase.module.css';

const examples = [
  {
    title: 'Before a marriage decision',
    description: 'Verify key details about someone’s identity and background before making a commitment.',
    category: 'Background verification',
    href: '/services#pre-matrimonial-investigation',
    image: '/Home/gd-2.jpg',
    alt: 'A board covered with records and photographs',
  },
  {
    title: 'When accounts conflict',
    description: 'Build a timeline of relevant events when you have conflicting information.',
    category: 'Surveillance',
    href: '/services#post-matrimonial-investigation',
    image: '/Home/gd-3.jpg',
    alt: 'Two people in an interview room with a board behind them',
  },
  {
    title: 'When records raise questions',
    description: 'Review available messages, timestamps, and other digital records to understand what happened.',
    category: 'Digital evidence',
    href: '/services#post-matrimonial-investigation',
    image: '/Home/gd-5.jpg',
    alt: 'An investigator examining documents spread across a desk',
  },
  {
    title: 'When a business concern surfaces',
    description: 'Gather evidence about a potential risk involving a person, partner, or operation.',
    category: 'Corporate intelligence',
    href: '#contact',
    image: '/Home/gd-1.jpg',
    alt: 'An investigator reading a document in front of a case board',
  },
];

export default function InvestigationShowcase() {
  return (
    <section className={styles.showcase} aria-labelledby="investigation-showcase-title">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <h2 id="investigation-showcase-title">When an investigation can help</h2>
          <div className={styles.summary}>
            <p>See how we approach questions about relationships, records, and business risks.</p>
            <Link href="/services" className={styles.explore}>
              Explore our services <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <ul className={styles.gallery}>
          {examples.map(({ title, description, category, href, image, alt }) => (
            <li className={styles.card} key={title}>
              <Link href={href} className={styles.cardLink}>
                <div className={styles.photo}>
                  <Image src={image} alt={alt} fill sizes="(max-width: 640px) 94vw, 38vw" />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className={styles.footer}>
                  <span>{category}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
