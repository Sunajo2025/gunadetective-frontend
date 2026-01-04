'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function AboutUsIntro() {
  const handleScrollToNext = () => {
    const nextSection = document.getElementById('about-details');
    if (nextSection) nextSection.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full overflow-hidden bg-black text-white py-28 sm:py-32 px-6 sm:px-10 lg:px-16 flex justify-center items-center">
      {/* ===== Subtle Grid Overlay ===== */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:70px_70px] opacity-20"></div>

      {/* ===== Main Content ===== */}
      <div className="relative z-20 max-w-7xl w-full text-center flex flex-col items-center space-y-8 animate-fadeUp">
        {/* Tagline */}
        <p
          className="uppercase text-xs sm:text-sm tracking-[0.2em] text-gray-400"
          style={{ fontFamily: '"Satoshi", sans-serif' }}
        >
          Integrity • Confidentiality • Trust
        </p>

        {/* Heading */}
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight"
          style={{
            fontFamily: '"Clash Display", sans-serif',
            background: 'linear-gradient(to right, #FFFFFF, #B8BAFF, #8D90FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          About{' '}
          <span className="font-normal bg-gradient-to-r from-[#B8BAFF] to-[#8D90FF] bg-clip-text text-transparent">
            Guna’s Hawkeye
          </span>
          <br /> Detective & Security Solutions
        </h1>

        {/* Description */}
        <p
          className="text-base sm:text-lg text-gray-400 max-w-4xl lg:max-w-5xl leading-relaxed"
          style={{ fontFamily: '"Satoshi", sans-serif' }}
        >
          Founded on principles of <span className="text-[#B8BAFF] font-medium">honesty, discipline, and precision</span>,  
          Guna’s Hawkeye Detective and Security Solutions stands as one of the most trusted  
          investigative firms in Tamil Nadu. Our team of experienced detectives, surveillance  
          experts, and analysts deliver actionable insights while maintaining the highest  
          standards of confidentiality.  
          <br />
          <br />
          From <span className="text-[#B8BAFF] font-medium">personal investigations</span> to <span className="text-[#B8BAFF] font-medium">corporate intelligence</span>,  
          we ensure that every client receives evidence-based clarity and unwavering discretion.
        </p>

        {/* ===== Animated Gradient Button ===== */}
        <motion.button
          onClick={handleScrollToNext}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative inline-flex items-center justify-center gap-3 px-8 py-3 sm:py-3.5 rounded-full font-medium text-sm sm:text-base overflow-hidden group transition-transform mt-4"
          style={{
            fontFamily: '"Satoshi", sans-serif',
            background: 'linear-gradient(to right, #B8BAFF, #1E1E2A)',
          }}
        >
          {/* Shimmer Animation Border */}
          <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
            <div className="absolute inset-0 animate-border-rotate">
              <div
                className="absolute w-16 h-full"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, #B8BAFF, white, transparent)',
                  filter: 'blur(8px)',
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
            className="z-10 relative font-semibold tracking-wide bg-gradient-to-r from-white via-[#C6C8FF] to-[#B8BAFF] bg-clip-text text-transparent"
          >
            Learn More About Us
          </span>
          <ArrowRight className="z-10 relative w-5 h-5 bg-gradient-to-r from-white via-[#C6C8FF] to-[#B8BAFF] bg-clip-text text-violet-100 transition-transform group-hover:translate-x-1" />
        </motion.button>
      </div>

      {/* ===== Fonts & Animations ===== */}
      <style jsx>{`
        @import url('https://api.fontshare.com/v2/css?f[]=clash-display@600&f[]=satoshi@400,500&display=swap');

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes border-rotate {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(400%);
          }
        }

        .animate-fadeUp {
          animation: fadeUp 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-border-rotate {
          animation: border-rotate 3s linear infinite;
        }
      `}</style>
    </section>
  );
}
