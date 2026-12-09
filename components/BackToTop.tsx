'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowUp } from 'lucide-react';
import styles from './BackToTop.module.css';

export default function BackToTop() {
  const [progress, setProgress] = useState<number | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const page = document.scrollingElement ?? document.documentElement;
        const distance = page.scrollHeight - page.clientHeight;
        const offset = page.scrollTop;
        setProgress(
          distance > 0 && offset > Math.min(180, distance / 3)
            ? Math.min(100, (offset / distance) * 100)
            : null,
        );
      });
    };

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <a
      href="#top"
      className={styles.button}
      aria-label="Back to top"
      hidden={progress === null}
      style={{ '--scroll-progress': `${progress ?? 0}%` } as CSSProperties}
    >
      <span><ArrowUp size={21} strokeWidth={1.7} aria-hidden="true" /></span>
    </a>
  );
}
