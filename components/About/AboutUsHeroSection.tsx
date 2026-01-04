'use client';

import { motion } from 'framer-motion';

export default function AboutUsSection() {
  return (
    <section className="relative w-full bg-black text-white py-24 sm:py-28 px-6 sm:px-10 lg:px-16 overflow-hidden">
      {/* ===== Animated Violet Gradient Background ===== */}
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
          <div className="absolute w-[40rem] h-[40rem] bg-gradient-to-b from-[#4A4DFF]/30 to-transparent rounded-full blur-[140px]"></div>
          <div className="absolute w-[25rem] h-[25rem] bg-gradient-to-b from-[#8C8FFF]/60 to-transparent rounded-full blur-[100px]"></div>
        </div>
      </div>

      {/* ===== Main Content ===== */}
      <div className="max-w-7xl mx-auto mt-10 flex flex-col md:flex-row items-center justify-between gap-16 relative z-20">
        {/* ===== Left Content ===== */}
        <div className="flex flex-col items-start md:items-start space-y-8 md:w-1/2 text-center sm:text-left">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
            style={{
              fontFamily: '"Clash Display", sans-serif',
              background: 'linear-gradient(to right, #FFFFFF, #B8BAFF, #8D90FF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            About{' '}
            <span className="bg-gradient-to-r from-white to-[#B1B6FF] bg-clip-text text-transparent">
              Guna’s Hawkeye
            </span>
          </motion.h2>

        

          {/* ===== Tag List ===== */}
          <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
            {['Integrity', 'Confidentiality', 'Precision', 'Professionalism', 'Trust'].map(
              (tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 border border-white/10 text-gray-300 text-xs sm:text-sm rounded-full hover:border-[#A3A6FF] hover:text-[#B8BAFF] transition"
                  style={{ fontFamily: '"Satoshi", sans-serif' }}
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>

        {/* ===== Right Content ===== */}
        <div className="md:w-1/2 flex flex-col items-center md:items-end text-center md:text-right">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-xs sm:max-w-md"
            style={{ fontFamily: '"Satoshi", sans-serif' }}
          >
            With a team of skilled professionals and modern investigative tools, we have solved
            numerous cases ranging from personal to corporate investigations. Our goal is to
            deliver clarity and facts that empower clients to make informed decisions.
          </motion.p>

          {/* ===== Animated Gradient Button ===== */}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative inline-flex items-center gap-2 mt-6 px-8 py-3 rounded-full font-semibold overflow-hidden group text-sm sm:text-base"
            style={{
              fontFamily: '"Satoshi", sans-serif',
              background: 'linear-gradient(to right, #B8BAFF, #1E1E2A)',
              color: '#fff',
            }}
          >
            <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
              <div className="absolute inset-0 animate-border-rotate">
                <div
                  className="absolute w-16 h-full"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, #B8BAFF, white, transparent)',
                    filter: 'blur(6px)',
                  }}
                />
              </div>
              <div
                className="absolute inset-[2px] rounded-full"
                style={{
                  background: 'linear-gradient(to right, #B8BAFF, #1E1E2A)',
                }}
              />
            </div>

            <span
              className="relative z-10 bg-gradient-to-r from-white via-[#C6C8FF] to-[#B8BAFF] bg-clip-text text-transparent"
            >
              Learn More
            </span>
            <span
              className="relative z-10 transition-transform group-hover:translate-x-1 bg-gradient-to-r from-white via-[#C6C8FF] to-[#B8BAFF] bg-clip-text text-transparent"
            >
              →
            </span>
          </motion.a>

          {/* ===== Sub Tags ===== */}
          <div className="flex flex-wrap justify-center md:justify-end gap-3 mt-6">
            {['Surveillance', 'Background Checks', 'Cyber Crime', 'Forensic Support'].map(
              (tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 border border-white/10 text-gray-400 text-xs sm:text-sm rounded-full hover:border-[#B8BAFF] hover:text-[#C6C8FF] transition"
                  style={{ fontFamily: '"Satoshi", sans-serif' }}
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* ===== Font & Animation Styles ===== */}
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
