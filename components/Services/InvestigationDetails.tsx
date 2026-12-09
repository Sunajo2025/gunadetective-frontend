import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import styles from '../InteriorPage.module.css';

const investigations = [
  {
    id: 'pre-matrimonial-investigation',
    title: 'Pre-matrimonial investigation',
    description: 'Before making a commitment, we help you verify relevant information about a prospective partner and discuss any gaps in the available evidence.',
    photo: { src: '/Home/gd-2.jpg', alt: 'Photographs and records on an investigation board' },
    details: [
      { title: 'Background verification', description: 'Review relevant details about identity, education, occupation, and personal background.' },
      { title: 'Financial background', description: 'Review available information about employment, assets, and liabilities where relevant.' },
      { title: 'Lifestyle inquiries', description: 'Look into specific concerns about habits, routines, or social behavior.' },
      { title: 'Relationship history', description: 'Verify relevant information about past or current relationships.' },
    ],
  },
  {
    id: 'post-matrimonial-investigation',
    title: 'Post-matrimonial investigation',
    description: 'If you need to clarify a concern within a marriage, we can discuss what evidence is available and agree on the questions an investigation should address.',
    photo: { src: '/Home/gd-4.jpg', alt: 'Investigator studying a board of photos and notes' },
    details: [
      { title: 'Surveillance and monitoring', description: 'Observe and document activity relevant to the agreed scope.' },
      { title: 'Background verification', description: 'Check relevant personal, financial, or social details against available records.' },
      { title: 'Digital evidence', description: 'Review relevant digital records, communications, and timestamps that are available for examination.' },
      { title: 'Confidential reporting', description: 'Review the findings with you and explain what the evidence supports.' },
    ],
  },
];

export default function InvestigationDetails() {
  return (
    <div id="service-details">
      {investigations.map(({ id, title, description, photo, details }) => (
        <section key={id} id={id} className={styles.paper} aria-labelledby={`${id}-title`}>
          <div className={`${styles.inner} ${styles.editorial}`}>
            <div>
              <h2 id={`${id}-title`}>{title}</h2>
              <p className={styles.copy}>{description}</p>
              <ul className={styles.features}>
                {details.map((detail) => (
                  <li key={detail.title}>
                    <h3>{detail.title}</h3>
                    <p>{detail.description}</p>
                  </li>
                ))}
              </ul>
              <Link href="#contact" className={styles.textLink}>
                Discuss this service <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className={styles.detailPhoto}>
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 740px) 95vw, 37vw" />
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
