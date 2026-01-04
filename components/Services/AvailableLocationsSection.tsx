'use client';

import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

export default function AvailableLocationsSection() {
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
          <div className="absolute w-[45rem] h-[45rem] bg-gradient-to-b from-[#282A75]/40 to-transparent rounded-full blur-[160px]"></div>
          <div className="absolute w-[30rem] h-[30rem] bg-gradient-to-b from-[#4A4DFF]/40 to-transparent rounded-full blur-[120px]"></div>
          <div className="absolute w-[20rem] h-[20rem] bg-gradient-to-b from-[#7F83FF]/60 to-transparent rounded-full blur-[90px]"></div>
        </div>
      </div>

      {/* ===== Main Content ===== */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 text-center flex flex-col items-center gap-4"
      >
        {/* Title */}
        <h3
          className="text-2xl sm:text-3xl font-semibold"
          style={{
            fontFamily: '"Clash Display", sans-serif',
            background: 'linear-gradient(to right, #FFFFFF, #B1B6FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          We Are Available Here
        </h3>

        {/* Divider */}
        <div className="w-24 h-[2px] bg-gradient-to-r from-[#B8BAFF] to-transparent rounded-full mb-2"></div>

        {/* City Badges */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mt-2">
          {['Karur', 'Coimbatore', 'Salem', 'Erode'].map((city, index) => (
            <motion.div
              key={city}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="flex items-center gap-2 bg-[#151521]/60 border border-[#B8BAFF]/20 px-6 py-2 rounded-full hover:scale-105 transition-transform backdrop-blur-sm"
            >
              <MapPin size={18} className="text-[#B8BAFF]" />
              <span
                className="font-medium text-sm sm:text-base tracking-wide"
                style={{ fontFamily: '"Satoshi", sans-serif' }}
              >
                {city}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ===== Fonts ===== */}
      <style jsx>{`
        @import url('https://api.fontshare.com/v2/css?f[]=clash-display@500&f[]=satoshi@400,500&display=swap');
      `}</style>
    </section>
  );
}
