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
      className="min-h-[100svh]  relative overflow-hidden flex items-center py-20 sm:py-28 px-6 sm:px-10 bg-[#050509]"
    >
      {/* Background Grid Pattern */}
      <div className="absolute  inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] opacity-40"></div>

      {/* Subtle Glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/20 blur-3xl rounded-full animate-pulse-slow"></div>

      <div className="max-w-6xl mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
        {/* ===== Left Side Content ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 sm:space-y-8"
        >
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-[500] leading-tight text-white"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Confidential Inquiry<br />
            <span className="text-indigo-400">Starts Here</span>
          </h2>

          

          {/* Key Points */}
          <div className="space-y-3 sm:space-y-4">
            {[
              'All investigations are strictly confidential.',
              'Reports delivered within 48 hours of completion.',
              'Trained private investigators across India.',
            ].map((text, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center mt-1">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-300 text-sm sm:text-base" style={{ fontFamily: 'Raleway, sans-serif' }}>
                  {text}
                </p>
              </div>
            ))}
          </div>

          {/* Call or Mail */}
          <div className="pt-6 space-y-3">
            <a
              href="mailto:contact@detectiveagency.com"
              className="text-white text-lg hover:text-indigo-400 transition-colors block"
            >
              contact@detectiveagency.com
            </a>
            <p className="text-gray-400 text-sm sm:text-base">Available 24/7 for urgent cases and consultations.</p>
          </div>

          {/* Animated Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="cursor-pointer relative inline-flex items-center gap-2 px-7 py-3 rounded-full font-[500] text-sm sm:text-base tracking-wide group overflow-hidden"
            style={{
              background: 'linear-gradient(to right, #4A4DFF, #050509)',
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
              <div className="absolute inset-0 animate-border-rotate">
                <div
                  className="absolute w-16 h-full"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, white, rgba(79, 70, 229, 0.9), transparent)',
                    filter: 'blur(8px)',
                  }}
                />
              </div>
            </div>
            <span
              className="z-10 relative bg-gradient-to-r from-white to-indigo-400 bg-clip-text text-transparent"
            >
              Request a Consultation
            </span>
            <span className="z-10 relative transition-transform group-hover:translate-x-1 text-indigo-400">
              →
            </span>
          </motion.button>
        </motion.div>

        {/* ===== Right Side Form ===== */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6 sm:space-y-7"
        >
          {/* Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label className="text-white text-sm mb-2 block font-[500]">Full Name*</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400 transition"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="text-white text-sm mb-2 block font-[500]">Email*</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400 transition"
                placeholder="Enter your email"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="text-white text-sm mb-2 block font-[500]">Phone Number*</label>
            <input
              type="tel"
              value={formData.phoneNumber}
              onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400 transition"
              placeholder="+91 98765 43210"
            />
          </div>

          {/* Case Details */}
          <div>
            <label className="text-white text-sm mb-2 block font-[500]">Case Details*</label>
            <textarea
              rows={4}
              value={formData.caseDetails}
              onChange={(e) => setFormData({ ...formData, caseDetails: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400 transition resize-none"
              placeholder="Briefly describe your case"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || submitSuccess}
            className="w-full cursor-pointer py-3.5 sm:py-4 bg-white hover:bg-gray-100 text-gray-900 rounded-full font-[500] transition-all hover:scale-[1.02] disabled:opacity-90 disabled:cursor-not-allowed disabled:hover:scale-100 relative overflow-hidden"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending...
              </span>
            ) : submitSuccess ? (
              <span className="flex items-center justify-center gap-2 animate-successPulse">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Message Sent
              </span>
            ) : (
              'Submit Inquiry'
            )}
          </button>
        </motion.form>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes border-rotate {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
        .animate-border-rotate {
          animation: border-rotate 3s linear infinite;
        }

        @keyframes successPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.05); }
        }
        .animate-successPulse {
          animation: successPulse 0.6s ease-out;
        }
      `}</style>
    </section>
  );
}
