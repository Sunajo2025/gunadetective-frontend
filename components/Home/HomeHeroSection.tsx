'use client';

import { motion } from 'framer-motion';

export default function HomeHeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[100svh] bg-black text-white overflow-hidden px-6">
      {/* ===== Moving Gradient Background ===== */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 20% 30%, #4A4DFF33 0%, transparent 70%)',
            'radial-gradient(circle at 80% 20%, #7B7FFF33 0%, transparent 70%)',
            'radial-gradient(circle at 50% 80%, #B1B6FF33 0%, transparent 70%)',
            'radial-gradient(circle at 20% 30%, #4A4DFF33 0%, transparent 70%)',
          ],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* ===== Halo Glow Layers ===== */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="absolute w-[55rem] h-[55rem] bg-gradient-to-b from-[#282A75]/40 to-transparent rounded-full blur-[180px]"></div>
          <div className="absolute w-[40rem] h-[40rem] bg-gradient-to-b from-[#4A4DFF]/40 to-transparent rounded-full blur-[140px]"></div>
          <div className="absolute w-[25rem] h-[25rem] bg-gradient-to-b from-[#7F83FF]/60 to-transparent rounded-full blur-[100px]"></div>
        </div>
      </div>

      {/* ===== Main Content ===== */}
      <div className="relative z-20 text-center max-w-3xl mx-auto space-y-6 mt-20">
        

        {/* Heading */}
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight"
          style={{
            fontFamily: '"Clash Display", sans-serif',
            background: 'linear-gradient(to right, #ffffffff, #B1B6FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
             letterSpacing: '0.09em',
          }}
        >
          Uncover the truth,<br /> anytime, anywhere.
        </h1>

        {/* Subtext */}
        <p
          className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto font-light"
          style={{ fontFamily: '"Satoshi", sans-serif' }}
        >
          From surveillance to digital forensics  we combine technology and human insight
          to uncover the facts with precision and discretion.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            className="px-6 cursor-pointer py-3 rounded-lg bg-gradient-to-r from-[#6D72FF] to-[#4A4DFF] text-white font-medium transition-transform transform hover:scale-105 shadow-[0_0_25px_rgba(100,100,255,0.4)]"
            style={{ fontFamily: '"Satoshi", sans-serif' }}
          >
            Get a Free Consultation
          </button>
          <button
            className="px-6 py-3 cursor-pointer rounded-lg border border-[#4A4DFF]/50 text-gray-300 hover:border-[#7B7FFF] hover:text-[#A9ADFF] transition"
            style={{ fontFamily: '"Satoshi", sans-serif' }}
          >
            View Cases →
          </button>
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

      {/* ===== Fonts ===== */}
      <style jsx>{`
        @import url('https://api.fontshare.com/v2/css?f[]=clash-display@500&f[]=satoshi@400,500&display=swap');
      `}</style>
    </section>
  );
}
