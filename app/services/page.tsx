'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Header from '@/components/Header';

export default function ServicesPage(): JSX.Element {
  const params = useSearchParams();

  // Scroll to the correct service if linked with #id
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => {
          const headerHeight = document.querySelector('header')?.getBoundingClientRect().height || 0;
          const top = (el as HTMLElement).getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: top - headerHeight - 20, behavior: 'smooth' });
        }, 400);
      }
    }
  }, [params]);

  const services = [
    {
      id: 'surveillance',
      title: 'Surveillance & Monitoring',
      desc: `Our surveillance division specializes in discreet operations tailored for personal and corporate cases. 
      With advanced night-vision cameras, vehicle tracking systems, and on-ground intelligence experts, we ensure precise observation without compromising confidentiality. 
      Our team provides photo/video documentation, behavioral patterns, and movement logs, all maintained under strict secrecy.`,
      img: '/Home/gd-1.jpg',
    },
    {
      id: 'background-verification',
      title: 'Background Verification',
      desc: `We deliver comprehensive verification services to confirm an individual’s authenticity. 
      Whether you’re hiring an employee, validating a business partner, or assessing matrimonial backgrounds, our process covers identity checks, employment history, education validation, address verification, and social credibility analysis.`,
      img: '/Home/gd-2.jpg',
    },
    {
      id: 'cyber-forensics',
      title: 'Cyber & Digital Forensics',
      desc: `Our digital investigation experts uncover hidden truths in the digital world. 
      Using forensic-grade tools, we recover deleted messages, trace fraudulent activities, analyze malware, and identify IP footprints. 
      We assist businesses in cybercrime cases, digital data recovery, and online harassment tracking.`,
      img: '/Home/gd-3.jpg',
    },
    {
      id: 'corporate-intelligence',
      title: 'Corporate Intelligence',
      desc: `In today’s competitive era, business security goes beyond firewalls. 
      We provide competitive intelligence, internal fraud detection, due diligence analysis, and risk management solutions. 
      Our insights help organizations prevent data leaks, insider threats, and corporate espionage.`,
      img: '/Home/gd-4.jpg',
    },
  ];

  return (
    <div className="relative bg-black min-h-screen text-white overflow-hidden">
      {/* ✅ Header same as Home */}
      <Header />

      {/* Background Halo Glows */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="absolute w-[55rem] h-[55rem] bg-gradient-to-b from-[#282A75]/40 to-transparent rounded-full blur-[180px]" />
          <div className="absolute w-[40rem] h-[40rem] bg-gradient-to-b from-[#4A4DFF]/40 to-transparent rounded-full blur-[140px]" />
          <div className="absolute w-[25rem] h-[25rem] bg-gradient-to-b from-[#7F83FF]/60 to-transparent rounded-full blur-[100px]" />
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 text-center z-10 px-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-semibold mb-6"
          style={{
            background: 'linear-gradient(to right, #FFFFFF, #B1B6FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Our Services
        </motion.h1>

        <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
          Explore our specialized detective services built on technology, intelligence, and years of investigative experience.
        </p>

        <button
          onClick={() => {
            const el = document.getElementById('surveillance');
            if (el) {
              const headerHeight = document.querySelector('header')?.getBoundingClientRect().height || 0;
              const top = el.getBoundingClientRect().top + window.scrollY;
              window.scrollTo({ top: top - headerHeight - 20, behavior: 'smooth' });
            }
          }}
          className="px-8 py-3 rounded-lg bg-gradient-to-r from-[#6D72FF] to-[#4A4DFF] hover:scale-105 transition-transform font-medium shadow-[0_0_25px_rgba(100,100,255,0.3)]"
        >
          Know More
        </button>
      </section>

      {/* Services Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-28 space-y-28">
        {services.map((service, index) => (
          <motion.section
            key={service.id}
            id={service.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-10 items-center"
          >
            <img
              src={service.img}
              alt={service.title}
              className="rounded-xl shadow-lg w-full object-cover h-[320px] md:h-[420px]"
            />
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-[#A9ADFF]">
                {service.title}
              </h2>
              <p className="text-gray-300 leading-relaxed text-base md:text-lg whitespace-pre-line">
                {service.desc}
              </p>
            </div>
          </motion.section>
        ))}
      </div>

{/* ===== Footer ===== */}
<footer className="relative z-10 border-t border-white/10 mt-32 py-10 text-center">
  <p className="text-gray-400 text-sm" style={{ fontFamily: '"Poppins", sans-serif' }}>
    © {new Date().getFullYear()} DetectiveAI — All Rights Reserved
  </p>
</footer>




    </div>
  );
}
