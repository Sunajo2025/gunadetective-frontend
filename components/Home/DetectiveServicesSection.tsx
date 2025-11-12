'use client';

import { motion } from 'framer-motion';
import { Shield, Search, FileSearch, Smartphone } from 'lucide-react';

export default function DetectiveServicesSection() {
  const services = [
    {
      icon: <Search className="w-8 h-8 text-white" />,
      title: 'Surveillance & Monitoring',
      desc: 'Advanced tracking and visual intelligence to discreetly monitor any movement with precision and confidentiality.',
      img: '/Home/gd-1.jpg',
    },
    {
      icon: <FileSearch className="w-8 h-8 text-white" />,
      title: 'Background Verification',
      desc: 'Detailed investigation to validate personal, professional, and financial backgrounds before critical decisions.',
      img: '/Home/gd-2.jpg',
    },
    {
      icon: <Smartphone className="w-8 h-8 text-white" />,
      title: 'Cyber & Digital Forensics',
      desc: 'Tracing cyber footprints, recovering data, and uncovering digital deception with modern forensic tools.',
      img: '/Home/gd-3.jpg',
    },
    {
      icon: <Shield className="w-8 h-8 text-white" />,
      title: 'Corporate Intelligence',
      desc: 'Protecting businesses through strategic insight, competitive monitoring, and risk assessment analytics.',
      img: '/Home/gd-4.jpg',
    },
  ];

  return (
    <section className="relative py-12 md:py-16 px-6 sm:px-12 lg:px-24 bg-black text-white overflow-hidden">
       <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="absolute w-[55rem] h-[55rem] bg-gradient-to-b from-[#282A75]/40 to-transparent rounded-full blur-[180px]"></div>
          <div className="absolute w-[40rem] h-[40rem] bg-gradient-to-b from-[#4A4DFF]/40 to-transparent rounded-full blur-[140px]"></div>
          <div className="absolute w-[25rem] h-[25rem] bg-gradient-to-b from-[#7F83FF]/60 to-transparent rounded-full blur-[100px]"></div>
        </div>
      </div>
      {/* Heading */}
      <div className="relative z-10 text-center mb-16">
        <h2
          className="text-3xl md:text-4xl font-[500] tracking-tight"
          style={{
            fontFamily: '"Poppins", sans-serif',
            background: 'linear-gradient(135deg, #FFFFFF, #ffffffff, #5251a9ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Our Innovative Solutions For Everyone
        </h2>
      </div>

      {/* Services Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="group relative rounded-lg overflow-hidden"
          >
            {/* Image with icon at bottom-left */}
            <div className="relative h-64 w-full">
              <img
                src={service.img}
                alt={service.title}
                className="object-cover h-full w-full"
              />
              <div className="absolute bottom-4 left-4 bg-black/50 p-2 rounded">
                {service.icon}
              </div>
            </div>

            {/* Overlay for content */}
            <div className=" py-6">
              <h3
                className="text-xl font-semibold mb-2"
                style={{
                  fontFamily: '"Poppins", sans-serif',
                  background: 'linear-gradient(135deg, #FFFFFF, #efeff2ff, #39289cff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {service.title}
              </h3>
              <p
                className="text-gray-300 text-base mb-4"
                style={{ fontFamily: '"Raleway", sans-serif' }}
              >
                {service.desc}
              </p>
              <a
                className="text-white font-medium text-sm inline-flex items-center hover:text-[#7851A9] hover:underline"
                style={{ fontFamily: '"Raleway", sans-serif' }}
                href="#"
              >
                Know More →
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Font Imports */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&family=Raleway:wght@400;500;600&display=swap');
      `}</style>
    </section>
  );
}
