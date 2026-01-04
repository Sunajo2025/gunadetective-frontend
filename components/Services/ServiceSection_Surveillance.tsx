'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function PostMatrimonialInvestigationWiderImage() {
  return (
    <section className="relative w-full bg-black text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-10 overflow-hidden flex justify-center">
       <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_20%_30%,rgba(109,114,255,0.15)_0%,transparent_70%),radial-gradient(circle_at_70%_60%,rgba(147,150,255,0.1)_0%,transparent_70%),radial-gradient(circle_at_50%_80%,rgba(109,114,255,0.2)_0%,transparent_70%)]"></div>

      {/* ===== Subtle Grid Overlay ===== */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:70px_70px] opacity-20"></div>
      {/* ===== Main Container ===== */}
      <div className="relative z-20 w-full max-w-7xl flex flex-col gap-14">
        {/* ===== Intro Section ===== */}
        <div className="flex flex-col gap-5 text-left">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight"
            style={{
              fontFamily: '"Clash Display", sans-serif',
              background: 'linear-gradient(to right, #FFFFFF, #B8BAFF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Post Matrimonial Investigation
          </h2>

          <p
            className="text-gray-300 text-base sm:text-lg leading-relaxed"
            style={{ fontFamily: '"Satoshi", sans-serif' }}
          >
            At{' '}
            <span className="text-[#B8BAFF] font-medium">
              Guna’s Hawkeye Detective and Security Solutions
            </span>
            , we understand that doubts in a marriage can be emotionally challenging.  
            Our post-matrimonial investigation services are designed to bring you truth,  
            clarity, and peace of mind — handled with absolute confidentiality.
          </p>

          <p
            className="text-gray-400 text-base leading-relaxed"
            style={{ fontFamily: '"Satoshi", sans-serif' }}
          >
            Whether you’re concerned about a partner’s behavior or need factual evidence  
            to address suspicion, our skilled investigators specialize in discreetly  
            gathering information using proven, ethical methods. With precision, empathy,  
            and integrity, we deliver results that help you make informed decisions  
            without compromising your privacy.
          </p>
        </div>

        {/* ===== Compact Two Column Section ===== */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-14 py-4 md:-mt-10">
          {/* ===== Left Column: Points ===== */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-[48%] space-y-5"
          >
            {[
              {
                title: 'Surveillance & Monitoring',
                desc: 'We discreetly observe and document activities to uncover the truth without compromising privacy.',
              },
              {
                title: 'Background Verification',
                desc: 'Comprehensive checks on personal, financial, and social details to expose any hidden facts.',
              },
              {
                title: 'Digital Footprint Analysis',
                desc: 'We analyze online behavior, communication trails, and digital patterns to reveal unseen details.',
              },
              {
                title: 'Confidential Reporting',
                desc: 'Your privacy is our priority — every report and proof is securely handled and shared only with you.',
              },
            ].map((item, i) => (
              <div key={i}>
                <h4
                  className="text-[#B8BAFF] font-semibold text-lg sm:text-xl"
                  style={{ fontFamily: '"Satoshi", sans-serif' }}
                >
                  {item.title}
                </h4>
                <p
                  className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-md"
                  style={{ fontFamily: '"Satoshi", sans-serif' }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </motion.div>

          {/* ===== Right Column: Wider Image ===== */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-[62%] flex justify-center md:justify-end"
          >
            <div className="relative w-full max-w-2xl overflow-hidden  shadow-lg">
              <Image
                src="/Home/gd-4.jpg"
                alt="Post Matrimonial Investigation"
                width={900}
                height={500}
                className="object-cover w-full h-full opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0A14]/80"></div>
            </div>
          </motion.div>
        </div>

        {/* ===== Animated Button ===== */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex justify-start py-2 md:-mt-18"
        >
          <button
            className="cursor-pointer relative inline-flex items-center gap-2 px-8 sm:px-10 py-3 sm:py-3.5 rounded-full font-medium transition hover:scale-105 transform text-sm sm:text-base tracking-wide group overflow-visible"
            style={{
              background: 'linear-gradient(to right, #B8BAFF, #1E1E2A)',
              fontFamily: '"Satoshi", sans-serif',
            }}
          >
            {/* Animated Border Wrapper */}
            <div
              className="absolute inset-0 rounded-full overflow-hidden pointer-events-none"
              style={{ padding: '2px' }}
            >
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
              className="z-10 relative"
              style={{
                background: 'linear-gradient(to right, white, #B8BAFF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: '600',
              }}
            >
              Contact Us
            </span>
            <span
              className="z-10 relative transition-transform group-hover:translate-x-1"
              style={{
                background: 'linear-gradient(to right, white, #B8BAFF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              →
            </span>
          </button>
        </motion.div>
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
