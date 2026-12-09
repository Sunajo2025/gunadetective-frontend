'use client';

import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './DetectiveServicesSection.module.css';

const photos = {
  documents: { src: '/Home/gd-1.jpg', alt: 'Investigator reviewing documents' },
  records: { src: '/Home/gd-2.jpg', alt: 'Photos and documents pinned to an investigation board' },
  interview: { src: '/Home/gd-3.jpg', alt: 'Investigators in a low-lit interview room' },
  analysis: { src: '/Home/gd-4.jpg', alt: 'Investigator studying photos and notes' },
  evidence: { src: '/Home/gd-5.jpg', alt: 'Investigators examining evidence on a desk' },
};

const services = [
  {
    title: 'Surveillance & Monitoring',
    description: 'Get a clearer picture of what happened and when. We document relevant activity discreetly so you can make your next decision with facts.',
    photos: [photos.documents, photos.analysis],
    areas: ['Field observation', 'Activity reports'],
  },
  {
    title: 'Background Verification',
    description: 'Verify the personal, professional, or financial information that matters before making an important commitment.',
    photos: [photos.records, photos.evidence],
    areas: ['Records review', 'Credential checks'],
  },
  {
    title: 'Digital Forensics',
    description: 'Understand what happened when a case involves devices, accounts, or digital records. We review the available evidence and explain what it shows.',
    photos: [photos.evidence, photos.documents],
    areas: ['Digital evidence', 'Incident review'],
  },
  {
    title: 'Corporate Intelligence',
    description: 'Investigate concerns that could affect your business and gather evidence to inform decisions about people, partners, and operations.',
    photos: [photos.analysis, photos.interview],
    areas: ['Due diligence', 'Business risk'],
  },
];

export default function DetectiveServicesSection({ detailsHref = '/services' }: { detailsHref?: string }) {
  const [selected, setSelected] = useState(0);
  const service = services[selected];

  return (
    <section id="services" className={styles.services} aria-labelledby="home-services-title">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <h2 id="home-services-title">Investigation services</h2>
          <p>Confidential support for personal and business matters.</p>
        </div>

        <div className={styles.showcase}>
          <ul className={styles.options} aria-label="Choose a service to preview">
            {services.map(({ title }, index) => (
              <li key={title}>
                <button
                  type="button"
                  className={styles.option}
                  aria-pressed={selected === index}
                  aria-controls="home-service-preview"
                  onClick={() => setSelected(index)}
                >
                  <ArrowRight size={19} strokeWidth={1.6} aria-hidden="true" />
                  {title}
                </button>
              </li>
            ))}
          </ul>

          <div id="home-service-preview" className={styles.preview}>
            <div key={service.title} className={styles.photos}>
              {service.photos.map(({ src, alt }) => (
                <div key={src} className={styles.photo}>
                  <Image src={src} alt={alt} fill sizes="(max-width: 760px) 47vw, 29vw" />
                </div>
              ))}
            </div>
            <div className={styles.summary} aria-live="polite" aria-atomic="true">
              <p>{service.description}</p>
              <ul className={styles.areas} aria-label="What this service covers">
                {service.areas.map((area) => <li key={area}>{area}</li>)}
              </ul>
            </div>
            <Link href={detailsHref} className={styles.explore}>
              Explore service details <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={styles.invitation}>
          <p>Start with a confidential conversation.</p>
          <Link href="#contact">
            Get in touch <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
