'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, Search, FileSearch, Smartphone } from 'lucide-react';

export default function DetectiveServicesSection() {
  const services = [
    {
      icon: <Search className="w-8 h-8 text-white" />,
      title: 'Surveillance & Monitoring',
      desc: 'Advanced tracking and visual intelligence to discreetly monitor movements with precision and confidentiality.',
      img: '/Home/gd-1.jpg',
      id: 'surveillance',
    },
    {
      icon: <FileSearch className="w-8 h-8 text-white" />,
      title: 'Background Verification',
      desc: 'Detailed investigation to validate personal, professional, and financial backgrounds before important decisions.',
      img: '/Home/gd-2.jpg',
      id: 'background-verification',
    },
    {
      icon: <Smartphone className="w-8 h-8 text-white" />,
      title: 'Cyber & Digital Forensics',
      desc: 'Tracing cyber footprints, recovering lost data, and uncovering digital deception using advanced forensic tools.',
      img: '/Home/gd-3.jpg',
      id: 'cyber-forensics',
    },
    {
      icon: <Shield className="w-8 h-8 text-white" />,
      title: 'Corporate Intelligence',
      desc: 'Protecting businesses through strategic insights, competitive monitoring, and detailed risk assessment analytics.',
      img: '/Home/gd-4.jpg',
      id: 'corporate-intelligence',
    },
  ];

  return (
    <section
      id="services"
      className="relative py-12 md:py-16 px-6 sm:px-12 lg:px-24 bg-black text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative">
          <div className="absolute w-[50rem] h-[50rem] bg-gradient-to-b from-[#282A75]/40 to-transparent rounded-full blur-[180px]"></div>
          <div className="absolute w-[35rem] h-[35rem] bg-gradient-to-b from-[#4A4DFF]/40 to-transparent rounded-full blur-[140px]"></div>
        </div>
      </div>

      <div className="relative z-10 text-center mb-16">
        <h2
          className="text-3xl md:text-4xl font-[500]"
          style={{
            fontFamily: '"Poppins", sans-serif',
            background: 'linear-gradient(135deg, #FFFFFF, #B1B6FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Our Innovative Solutions For Everyone
        </h2>
      </div>

      {/* Service Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto relative z-10">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="relative rounded-lg overflow-hidden bg-white/5"
          >
            <img src={service.img} alt={service.title} className="object-cover h-64 w-full" />
            {/* <div className="absolute bottom-4 left-4 bg-black/50 p-2 rounded">{service.icon}</div> */}

            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-300 text-base mb-4">{service.desc}</p>

              {/* ⬇️ Clean “Know More” link only (no arrow) */}
              <Link
                href={`/services#${service.id}`}
                className="text-[#A9ADFF] font-medium text-sm hover:text-white transition-colors"
              >
                Know More
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
