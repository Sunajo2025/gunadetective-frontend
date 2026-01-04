'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, Search, FileSearch, Smartphone } from 'lucide-react';

export default function DetectiveServicesSection() {
  const services = [
    {
      icon: <Search className="w-8 h-8 text-[#B8BAFF]" />,
      title: 'Surveillance & Monitoring',
      desc: 'Advanced tracking and visual intelligence to discreetly monitor movements with precision and confidentiality.',
      img: '/Home/gd-1.jpg',
      id: 'surveillance',
    },
    {
      icon: <FileSearch className="w-8 h-8 text-[#B8BAFF]" />,
      title: 'Background Verification',
      desc: 'Detailed investigation to validate personal, professional, and financial backgrounds before important decisions.',
      img: '/Home/gd-2.jpg',
      id: 'background-verification',
    },
    {
      icon: <Smartphone className="w-8 h-8 text-[#B8BAFF]" />,
      title: 'Cyber & Digital Forensics',
      desc: 'Tracing cyber footprints, recovering lost data, and uncovering digital deception using advanced forensic tools.',
      img: '/Home/gd-3.jpg',
      id: 'cyber-forensics',
    },
    {
      icon: <Shield className="w-8 h-8 text-[#B8BAFF]" />,
      title: 'Corporate Intelligence',
      desc: 'Protecting businesses through strategic insights, competitive monitoring, and detailed risk assessment analytics.',
      img: '/Home/gd-4.jpg',
      id: 'corporate-intelligence',
    },
  ];

  return (
    <section
      id="services"
      className="relative py-20 md:py-28 px-6 sm:px-10 lg:px-16 bg-black text-white overflow-hidden"
    >
      {/* ===== Animated Gradient Background ===== */}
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
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ===== Glow Layers ===== */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative">
          <div className="absolute w-[55rem] h-[55rem] bg-gradient-to-b from-[#2A2C80]/40 to-transparent rounded-full blur-[180px]"></div>
          <div className="absolute w-[40rem] h-[40rem] bg-gradient-to-b from-[#4A4DFF]/40 to-transparent rounded-full blur-[140px]"></div>
        </div>
      </div>

      {/* ===== Section Heading ===== */}
      <div className="relative z-10 text-center mb-16">
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight"
          style={{
            fontFamily: '"Clash Display", sans-serif',
            background: 'linear-gradient(to right, #FFFFFF, #B8BAFF, #8D90FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Our Innovative Solutions For Everyone
        </h2>
        <p
          className="text-gray-400 text-base sm:text-lg mt-4 max-w-3xl mx-auto"
          style={{ fontFamily: '"Satoshi", sans-serif' }}
        >
          From personal to corporate cases, Guna’s Hawkeye Detective and Security Solutions delivers 
          reliable insights with unmatched precision and trust.
        </p>
      </div>

      {/* ===== Service Cards ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto relative z-10">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="relative  overflow-hidden "
          >
            {/* Image */}
            <div className="relative w-full h-64 overflow-hidden">
              <motion.img
                src={service.img}
                alt={service.title}
                className="object-cover w-full h-full opacity-90 hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-4 left-4 bg-black/50 p-2 rounded-lg backdrop-blur-sm">
                {service.icon}
              </div>
            </div>

            {/* Content */}
            <div className="py-2 text-left">
              <h3
                className="text-xl font-semibold mb-2 bg-gradient-to-r from-white to-[#B8BAFF] bg-clip-text text-transparent"
                style={{ fontFamily: '"Clash Display", sans-serif' }}
              >
                {service.title}
              </h3>
              <p
                className="text-gray-400 text-sm sm:text-base mb-4 leading-relaxed"
                style={{ fontFamily: '"Satoshi", sans-serif' }}
              >
                {service.desc}
              </p>

              {/* ===== Animated Gradient Button (Know More) ===== */}
              <motion.div>
                <Link
                  href={`/services#${service.id}`}
                  className="relative inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full font-medium text-sm overflow-hidden group transition-transform"
                  style={{
                    fontFamily: '"Satoshi", sans-serif',
                    background: 'linear-gradient(to right, #B8BAFF, #1E1E2A)',
                  }}
                >
                  {/* Animated Border */}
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
                    Know More
                  </span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ===== Fonts & Animation Styles ===== */}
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
