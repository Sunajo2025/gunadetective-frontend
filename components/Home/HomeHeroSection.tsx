'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function HomeHeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[100svh] bg-black text-white overflow-hidden px-6">
      {/* ===== Moving Gradient Background ===== */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 20% 30%, #5B5FFF33 0%, transparent 70%)',
            'radial-gradient(circle at 80% 20%, #8488FF33 0%, transparent 70%)',
            'radial-gradient(circle at 50% 80%, #BFC2FF33 0%, transparent 70%)',
            'radial-gradient(circle at 20% 30%, #5B5FFF33 0%, transparent 70%)',
          ],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* ===== Halo Glow Layers ===== */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="absolute w-[55rem] h-[55rem] bg-gradient-to-b from-[#2A2C80]/40 to-transparent rounded-full blur-[180px]"></div>
          <div className="absolute w-[40rem] h-[40rem] bg-gradient-to-b from-[#4A4DFF]/40 to-transparent rounded-full blur-[140px]"></div>
          <div className="absolute w-[25rem] h-[25rem] bg-gradient-to-b from-[#8C8FFF]/60 to-transparent rounded-full blur-[100px]"></div>
        </div>
      </div>

      {/* ===== Main Content ===== */}
      <div className="relative z-20 text-center max-w-3xl mx-auto space-y-6 mt-20">
        {/* Heading */}
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight"
          style={{
            fontFamily: '"Clash Display", sans-serif',
            background: 'linear-gradient(to right, #FFFFFF, #B8BAFF, #8D90FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '0.09em',
          }}
        >
          Uncover the truth,<br /> anytime, anywhere.
        </h1>

        {/* Subtext */}
        <p
          className="text-gray-300 text-base sm:text-lg max-w-7xl mx-auto font-light leading-relaxed"
          style={{ fontFamily: '"Satoshi", sans-serif' }}
        >
          From surveillance to digital forensics  we combine technology, intuition,  
          and expertise to reveal facts with integrity, precision, and discretion.
        </p>

        {/* ===== Buttons ===== */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          {/* Primary Animated Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="relative inline-flex items-center justify-center gap-2 px-8 py-3 sm:py-3.5 rounded-full font-medium text-sm sm:text-base overflow-hidden group transition-transform"
            style={{
              fontFamily: '"Satoshi", sans-serif',
              background: 'linear-gradient(to right, #5056ffff, #1E1E2A)',
            }}
          >
            {/* Animated Border Layer */}
            <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
              <div className="absolute inset-0 animate-border-rotate">
                <div
                  className="absolute w-16 h-full"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, #5056ffff, white, transparent)',
                    filter: 'blur(8px)',
                  }}
                />
              </div>
              <div
                className="absolute inset-[2px] rounded-full"
                style={{
                  background: 'linear-gradient(to right, #5056ffff, #1E1E2A)',
                }}
              />
            </div>

            <span
              className="z-10 relative font-semibold tracking-wide bg-gradient-to-r from-white via-[#C6C8FF] to-[#B8BAFF] bg-clip-text text-transparent"
            >
              Get a Free Consultation
            </span>
          </motion.button>

          {/* Secondary Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3 sm:py-3.5 rounded-full border border-[#B8BAFF]/40 text-gray-300 hover:border-[#B8BAFF] hover:text-[#C6C8FF] transition"
            style={{ fontFamily: '"Satoshi", sans-serif' }}
          >
            View Cases →
          </motion.button>
        </div>
      </div>

      {/* ===== Trusted Partners Section ===== */}
      <div className="relative z-20 w-full mt-20 flex flex-col items-center">
        <p
          className="uppercase text-gray-400 tracking-[0.15em] text-sm mb-6"
          style={{ fontFamily: '"Satoshi", sans-serif' }}
        >
          Trusted by leading partners
        </p>

        <div className="flex flex-wrap justify-center items-center gap-10 opacity-90">
          {['Interpol', 'Forensic Labs', 'CyberSecure AI', 'UrbanEye Security', 'GovWatch'].map(
            (partner) => (
              <p
                key={partner}
                className="text-lg sm:text-xl text-gray-300 tracking-wide hover:text-white transition-colors"
                style={{ fontFamily: '"Clash Display", sans-serif' }}
              >
                {partner}
              </p>
            )
          )}
        </div>
      </div>

      {/* ===== Fonts & Animations ===== */}
      <style jsx>{`
        @import url('https://api.fontshare.com/v2/css?f[]=clash-display@600&f[]=satoshi@400,500&display=swap');

        @keyframes border-rotate {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(400%);
          }
        }

        .animate-border-rotate {
          animation: border-rotate 3s linear infinite;
        }
      `}</style>
    </section>
  );
}
