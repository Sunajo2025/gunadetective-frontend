import { ArrowUpRight, MapPin } from 'lucide-react';
import styles from './ServiceAreas.module.css';
import neon from './NeonBorder.module.css';

const cities = ['Karur', 'Coimbatore', 'Salem', 'Erode'];

export default function ServiceAreas() {
  return (
    <section className={styles.section} aria-labelledby="service-areas-title">
      <div className={`${styles.panel} ${neon.border}`}>
        <div>
          <h2 id="service-areas-title">Where we work</h2>
          <p>Private investigations across Tamil Nadu.</p>
          <a href="#contact" className={`${styles.contact} ${neon.border}`}>
            Ask about your location <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <ul className={styles.areas}>
          {cities.map((city) => (
            <li key={city}><MapPin size={18} strokeWidth={1.5} aria-hidden="true" />{city}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
