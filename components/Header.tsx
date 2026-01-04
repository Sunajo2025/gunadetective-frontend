'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const lastScrollY = useRef(0);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const pathname = usePathname();

  useEffect(() => setIsMounted(true), []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);

      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY.current) setIsVisible(false);
        else if (currentScrollY < lastScrollY.current) setIsVisible(true);
      } else setIsVisible(true);

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        buttonRef.current &&
        event.target instanceof Node &&
        !menuRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  const handleToggleMenu = () => setIsMenuOpen((prev) => !prev);

  const navClass = `
    fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out
    ${isVisible ? 'translate-y-0' : '-translate-y-full'}
    ${scrolled ? 'bg-black/80 backdrop-blur-lg' : 'bg-transparent'}
  `;

  const links = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Our Services' },
    { href: '/about', label: 'About Us' },
    { href: '/testimonials', label: 'Testimonials' },
  ];

  return (
    <>
      <nav className={navClass}>
        <div className="mx-auto w-[90%] flex items-center justify-between px-3 sm:px-4 md:px-6 py-4 transition-all duration-300 max-sm:px-0">
          {/* ===== Logo ===== */}
          <Link href="/" className="flex items-center z-[60]">
            <Image
              src="/logo_ghd.png"
              alt="DetectiveAI Logo"
              width={60}
              height={60}
              className="object-contain"
            />
          </Link>

          {/* ===== Desktop Menu ===== */}
          <div className="hidden md:flex flex-1 justify-center gap-12 text-gray-300 text-md">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative pb-1 transition-all duration-300 group ${
                    isActive
                      ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-[#C6C8FF] to-[#B8BAFF] font-medium'
                      : 'hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-white hover:via-[#C6C8FF] hover:to-[#B8BAFF]'
                  }`}
                  style={{ fontFamily: '"Satoshi", sans-serif' }}
                >
                  {link.label}

                  {/* Gradient underline animation */}
                  <span
                    className={`absolute left-0 bottom-0 w-full h-[2px] bg-gradient-to-r from-white via-[#C6C8FF] to-[#B8BAFF] transform transition-transform duration-300 origin-center ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                    }`}
                  ></span>
                </Link>
              );
            })}
          </div>

          {/* ===== Desktop Contact Button ===== */}
          <Link
            href="/contact"
            className="hidden md:block px-5 py-2 rounded-full text-sm font-medium text-white transition-all border border-[#B8BAFF]/40 hover:border-[#B8BAFF] hover:text-[#B8BAFF]"
            style={{ fontFamily: '"Satoshi", sans-serif' }}
          >
            Contact Us
          </Link>

          {/* ===== Mobile Toggle Button ===== */}
          <button
            ref={buttonRef}
            onClick={handleToggleMenu}
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 hover:bg-white/10 rounded-lg transition relative z-[70]"
            aria-label="Toggle menu"
            type="button"
          >
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
      </nav>

      {/* ===== Backdrop Overlay ===== */}
      {isMounted && isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-md z-[45] transition-opacity duration-300 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* ===== Mobile Menu ===== */}
      {isMounted && isMenuOpen && (
        <div
          ref={menuRef}
          className="fixed left-1/2 top-24 -translate-x-1/2 w-[85%] sm:w-[70%] max-w-md bg-black/90 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-2xl transition-all duration-300 z-[48] md:hidden animate-in fade-in zoom-in-95"
        >
          <div className="flex flex-col items-center py-6 px-4 gap-5 text-center">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`text-base font-light transition transform hover:scale-105 ${
                  pathname === link.href
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-[#C6C8FF] to-[#B8BAFF]'
                    : 'text-gray-200 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-white hover:via-[#C6C8FF] hover:to-[#B8BAFF]'
                }`}
                style={{ fontFamily: '"Satoshi", sans-serif' }}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 px-5 py-2 border border-[#B8BAFF]/40 rounded-full text-white text-sm hover:border-[#B8BAFF] hover:text-[#B8BAFF] transition transform hover:scale-105"
              style={{ fontFamily: '"Satoshi", sans-serif' }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
