'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About us' },
  { href: '/testimonials', label: 'Testimonials' },
];

export default function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLElement>(null);
  const [hiddenOnPath, setHiddenOnPath] = useState<string | null>(null);

  useEffect(() => {
    let previousY = Math.max(0, window.scrollY);

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      if (currentY > 6 && Math.abs(currentY - previousY) < 6) return;

      setHiddenOnPath(currentY > 6 && currentY > previousY ? pathname : null);
      previousY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  return (
    <header className={styles.header} data-hidden={hiddenOnPath === pathname}>
      <Link href="/" className={styles.wordmark} aria-label="Guna Detective home">
        Guna Detective<span>.</span>
      </Link>
      <nav className={styles.desktopNav} aria-label="Main navigation">
        {navigation.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={href === pathname ? 'page' : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <button className={styles.menuToggle} type="button" aria-label="Site menu" popoverTarget="site-navigation">
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <nav className={styles.menu} id="site-navigation" ref={menu} popover="auto" aria-label="Main navigation">
        {navigation.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={href === pathname ? 'page' : undefined}
            onNavigate={() => menu.current?.hidePopover()}
          >
            {label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <Link href="/contact" className={styles.contact} aria-current={pathname === '/contact' ? 'page' : undefined}>
        Contact us
      </Link>
    </header>
  );
}
