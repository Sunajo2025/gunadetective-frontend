'use client';

import { motion } from 'framer-motion';

export default function OurCommitmentSection() {
  return (
    <section className="relative w-full bg-black text-white py-20 px-6 sm:px-10 flex justify-center overflow-hidden">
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
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* ===== Halo Glow Layers ===== */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="absolute w-[40rem] h-[40rem] bg-gradient-to-b from-[#282A75]/40 to-transparent rounded-full blur-[140px]"></div>
          <div className="absolute w-[28rem] h-[28rem] bg-gradient-to-b from-[#4A4DFF]/40 to-transparent rounded-full blur-[110px]"></div>
          <div className="absolute w-[18rem] h-[18rem] bg-gradient-to-b from-[#7F83FF]/60 to-transparent rounded-full blur-[80px]"></div>
        </div>
      </div>

      {/* ===== Main Content ===== */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 text-center flex flex-col items-center gap-4 max-w-4xl"
      >
        <h3
          className="text-2xl sm:text-3xl font-semibold"
          style={{
            fontFamily: '"Clash Display", sans-serif',
            background: 'linear-gradient(to right, #FFFFFF, #B1B6FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Our Commitment
        </h3>

        <div className="w-24 h-[2px] bg-gradient-to-r from-[#B8BAFF] to-transparent rounded-full mb-2"></div>

        <p
          className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto"
          style={{ fontFamily: '"Satoshi", sans-serif' }}
        >
          We stand by our promise of delivering <span className="text-[#B8BAFF]">truth with integrity</span>.  
          Every investigation we conduct is handled with precision, discretion, and respect for your privacy.  
          Our goal is not only to reveal facts but also to bring you <span className="text-[#B8BAFF]">clarity, peace, and trust</span>.
        </p>
      </motion.div>

      {/* ===== Fonts ===== */}
      <style jsx>{`
        @import url('https://api.fontshare.com/v2/css?f[]=clash-display@500&f[]=satoshi@400,500&display=swap');
      `}</style>
    </section>
  );
}
