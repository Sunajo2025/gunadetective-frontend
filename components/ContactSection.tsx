'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';

export default function DetectiveContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    caseDetails: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phoneNumber.trim() || !formData.caseDetails.trim()) {
      alert('⚠️ Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 2500);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-black text-white py-20 sm:py-24 px-4 sm:px-6 lg:px-10 overflow-hidden flex justify-center"
    >
      {/* ===== Background Layers ===== */}
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_20%_30%,rgba(109,114,255,0.15)_0%,transparent_70%),radial-gradient(circle_at_80%_60%,rgba(147,150,255,0.1)_0%,transparent_70%),radial-gradient(circle_at_50%_80%,rgba(109,114,255,0.2)_0%,transparent_70%)]"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:70px_70px] opacity-20"></div>

      {/* ===== Main Container ===== */}
      <div className="relative z-20 w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-start">
        
        {/* ===== Left Side Content ===== */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6 text-left"
        >
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight"
            style={{
              fontFamily: '"Clash Display", sans-serif',
              background: 'linear-gradient(to right, #FFFFFF, #B8BAFF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Confidential Inquiry <br />
            Starts Here
          </h2>

          <p
            className="text-gray-300 text-base sm:text-lg leading-relaxed"
            style={{ fontFamily: '"Satoshi", sans-serif' }}
          >
            Whether it’s a personal concern or corporate matter, our team of professional detectives ensures every case is
            handled with <span className="text-[#B8BAFF] font-medium">confidentiality, precision, and integrity.</span>
          </p>

          {/* Bullet Points */}
          <div className="space-y-3 sm:space-y-4">
            {[
              'All investigations remain 100% confidential.',
              'Detailed reports within 48 hours of completion.',
              'Experienced investigators across major cities.',
            ].map((text, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#B8BAFF] flex items-center justify-center mt-1">
                  <svg
                    className="w-3 h-3 text-black"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p
                  className="text-gray-400 text-sm sm:text-base leading-relaxed"
                  style={{ fontFamily: '"Satoshi", sans-serif' }}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>

          {/* Contact Info */}
          <div className="pt-4 space-y-2">
            <a
              href="mailto:contact@detectiveagency.com"
              className="text-[#B8BAFF] text-lg font-medium hover:text-white transition-colors block"
              style={{ fontFamily: '"Satoshi", sans-serif' }}
            >
              contact@detectiveagency.com
            </a>
            <p
              className="text-gray-400 text-sm sm:text-base"
              style={{ fontFamily: '"Satoshi", sans-serif' }}
            >
              Available 24/7 for urgent inquiries and private consultations.
            </p>
          </div>

  
          
        </motion.div>

        {/* ===== Right Side Form ===== */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 sm:space-y-7"
        >
          {/* Full Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm text-[#B8BAFF] font-medium mb-2">Full Name*</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-[#B8BAFF]/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#B8BAFF] transition"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm text-[#B8BAFF] font-medium mb-2">Email*</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-[#B8BAFF]/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#B8BAFF] transition"
                placeholder="Enter your email"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm text-[#B8BAFF] font-medium mb-2">Phone Number*</label>
            <input
              type="tel"
              value={formData.phoneNumber}
              onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-[#B8BAFF]/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#B8BAFF] transition"
              placeholder="+91 98765 43210"
            />
          </div>

          {/* Case Details */}
          <div>
            <label className="block text-sm text-[#B8BAFF] font-medium mb-2">Case Details*</label>
            <textarea
              rows={4}
              value={formData.caseDetails}
              onChange={(e) => setFormData({ ...formData, caseDetails: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-[#B8BAFF]/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#B8BAFF] transition resize-none"
              placeholder="Briefly describe your case"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || submitSuccess}
            className="w-full py-3.5 sm:py-4 bg-gradient-to-r from-[#B8BAFF] to-[#1E1E2A] hover:from-[#C2C4FF] hover:to-[#2B2B3A] text-black font-semibold rounded-full transition-transform hover:scale-[1.02] disabled:opacity-90 disabled:hover:scale-100"
            style={{ fontFamily: '"Satoshi", sans-serif' }}
          >
            {isSubmitting ? 'Sending...' : submitSuccess ? 'Message Sent ✓' : 'Submit Inquiry'}
          </button>
        </motion.form>
      </div>

      {/* ===== Animations ===== */}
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
