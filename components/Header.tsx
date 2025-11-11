'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="mb-10 fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-7xl bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-10 py-3 shadow-lg">
      <div className="flex items-center justify-between">
        {/* ===== Logo ===== */}
        <div className="flex items-center gap-2">
          <Image
            src="/logo_ghd.png" // <-- replace with your actual logo path
            alt="DetectiveAI Logo"
            width={50}
            height={50}
            className="object-contain"
          />
        </div>

        {/* ===== Nav Links ===== */}
        <nav
          className="hidden md:flex items-center gap-12 text-[16px] text-gray-200 tracking-wide"
          style={{ fontFamily: '"Poppins", sans-serif' }}
        >
          <Link href="#" className="hover:text-white transition-colors">
            Our Services
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            About Us
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Testimonials
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Our Capabilities
          </Link>
        </nav>

        {/* ===== Contact Button ===== */}
        <div className="flex items-center">
          <button
            className="px-5 py-2 text-sm rounded-full bg-gradient-to-r from-[#6D72FF] to-[#4A4DFF] text-white shadow-[0_0_15px_rgba(100,100,255,0.3)] hover:scale-105 transition-transform"
            style={{ fontFamily: '"Poppins", sans-serif' }}
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* ===== Fonts ===== */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');
      `}</style>
    </header>
  );
}
