import { ArrowUpRight, Check } from 'lucide-react';
import Link from 'next/link';
import styles from './InvestigationOptions.module.css';

const steps = [
  { title: 'Discuss', description: 'Tell us what you need to find out.' },
  { title: 'Define the scope', description: 'Agree on the questions the investigation should address.' },
  { title: 'Investigate', description: 'Gather and assess evidence relevant to those questions.' },
  { title: 'Review findings', description: 'Go over what the evidence shows and what remains open.' },
];

const options = [
  {
    title: 'Background verification',
    description: 'For a decision that depends on checking someone’s background.',
    details: ['Identity and credentials', 'Personal and professional background'],
    action: 'Explore background checks',
    href: '/services#pre-matrimonial-investigation',
  },
  {
    title: 'Private investigation',
    description: 'For personal concerns that need a closer look.',
    details: ['Discreet observation', 'Review of relevant activity and records'],
    action: 'Discuss your case',
    href: '#contact',
  },
  {
    title: 'Business inquiries',
    description: 'For concerns about a potential partner, employee, or operation.',
    details: ['Due diligence', 'Review of business risks'],
    action: 'Discuss a business matter',
    href: '#contact',
  },
];

export default function InvestigationOptions() {
  return (
    <section className={styles.section} aria-labelledby="investigation-options-title">
      <div className={styles.layout}>
        <div className={styles.promise}>
          <p className={styles.label}>Our approach</p>
          <h2 id="investigation-options-title">Know what to expect before we begin.</h2>
          <p className={styles.description}>
            We start by listening to your concerns and discussing what an investigation can clarify.
          </p>
        </div>

        <ol className={styles.steps} aria-label="Investigation process">
          {steps.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>

        <div className={styles.optionsIntro}>
          <h3>Find the right starting point.</h3>
          <p className={styles.description}>Choose the option that best fits what you need to find out.</p>
        </div>

        <ul className={styles.options} aria-label="Investigation options">
          {options.map(({ title, description, details, action, href }) => (
            <li key={title} className={styles.card}>
              <h4>{title}</h4>
              <p>{description}</p>
              <ul aria-label={`What ${title.toLowerCase()} covers`}>
                {details.map((detail) => (
                  <li key={detail}><Check size={16} aria-hidden="true" />{detail}</li>
                ))}
              </ul>
              <Link href={href}>
                {action} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
