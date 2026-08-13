import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Phone, Mail, MessageSquare, Download, Send, CheckCircle2, Sparkles, Terminal } from 'lucide-react';
import { DEVELOPER_INFO, ALL_SERVICES_LIST } from '../../data/portfolioData';

export const ContactCommandCenter: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: ALL_SERVICES_LIST[0],
    budget: '$1,000 - $3,000',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#00E5FF', '#7C3AED', '#00FFB2'],
    });
  };

  const triggerDownloadResume = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#00E5FF', '#00FFB2'],
    });

    // Create virtual resume text file download
    const element = document.createElement("a");
    const file = new Blob([
      `HESHUL PATEL - Full Stack Web Developer & Digital Growth Partner\n` +
      `Phone: ${DEVELOPER_INFO.phone}\n` +
      `Email: ${DEVELOPER_INFO.email}\n` +
      `Experience: ${DEVELOPER_INFO.experience}\n` +
      `Technologies: WordPress, Shopify, PHP, Laravel, React.js, Tailwind CSS, Technical SEO`
    ], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "Heshul_Patel_Resume.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <section id="contact" className="relative min-h-screen py-24 px-6 flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs font-space font-semibold text-cyan-400 uppercase tracking-widest mb-3">
            <Terminal size={14} />
            Command Center • Get In Touch
          </div>
          <h2 className="text-4xl sm:text-6xl font-space font-extrabold text-white">
            Let's Build Something <span className="text-gradient-cyan">Extraordinary</span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400 text-sm sm:text-base font-inter">
            Ready to scale your commercial web applications, custom e-commerce stores, or organic search traffic? Let's initiate contact.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Left Direct Action Hub (2 Columns) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-8 rounded-3xl glass-card space-y-6">
              <h3 className="text-2xl font-space font-bold text-white mb-2">
                Direct Communication Hub
              </h3>

              {/* Phone */}
              <a
                href={`tel:${DEVELOPER_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/70 border border-cyan-500/20 hover:border-cyan-400 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-cyan-950/80 text-cyan-400 group-hover:scale-110 transition-transform">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="text-xs font-space text-gray-400 uppercase block">Phone / Mobile</span>
                  <span className="text-base font-space font-bold text-white group-hover:text-cyan-300">
                    {DEVELOPER_INFO.phone}
                  </span>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${DEVELOPER_INFO.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/70 border border-purple-500/20 hover:border-purple-400 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-purple-950/80 text-purple-400 group-hover:scale-110 transition-transform">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="text-xs font-space text-gray-400 uppercase block">Direct Email</span>
                  <span className="text-base font-space font-bold text-white group-hover:text-purple-300">
                    {DEVELOPER_INFO.email}
                  </span>
                </div>
              </a>

              {/* WhatsApp Direct */}
              <a
                href={`https://wa.me/${DEVELOPER_INFO.phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/70 border border-emerald-500/20 hover:border-emerald-400 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-emerald-950/80 text-emerald-400 group-hover:scale-110 transition-transform">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <span className="text-xs font-space text-gray-400 uppercase block">WhatsApp Direct</span>
                  <span className="text-base font-space font-bold text-[#00FFB2]">
                    Instant Chat Active
                  </span>
                </div>
              </a>

              {/* Download Resume Button */}
              <button
                onClick={triggerDownloadResume}
                className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl bg-gradient-to-r from-[#00E5FF] via-[#7C3AED] to-[#00FFB2] text-slate-950 font-space font-extrabold text-xs uppercase tracking-wider shadow-neonCyan hover:scale-[1.02] transition-transform"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {/* Right Glass Contact Form (3 Columns) */}
          <div className="lg:col-span-3">
            <div className="p-8 sm:p-10 rounded-3xl glass-card relative overflow-hidden">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-950/80 border-2 border-[#00FFB2] flex items-center justify-center text-[#00FFB2] mb-4 shadow-neonGreen">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-space font-bold text-white mb-2">
                    Transmission Received!
                  </h3>
                  <p className="text-sm font-inter text-gray-300 max-w-md">
                    Thank you for reaching out, {formData.name}. Heshul Patel will respond to your query at {formData.email} within 4 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2.5 rounded-xl bg-slate-900 border border-cyan-500/30 text-xs font-space text-cyan-400 hover:text-white uppercase tracking-wider"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-2xl font-space font-bold text-white mb-4">
                    Send Project Brief
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-space text-gray-300 uppercase tracking-wider mb-2">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3.5 rounded-xl glass-input text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-space text-gray-300 uppercase tracking-wider mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3.5 rounded-xl glass-input text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-space text-gray-300 uppercase tracking-wider mb-2">
                        Service Required
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl glass-input text-sm bg-slate-950 text-white"
                      >
                        {ALL_SERVICES_LIST.slice(0, 10).map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-space text-gray-300 uppercase tracking-wider mb-2">
                        Estimated Budget
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl glass-input text-sm bg-slate-950 text-white"
                      >
                        <option value="< $1,000">&lt; $1,000</option>
                        <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                        <option value="$3,000 - $5,000">$3,000 - $5,000</option>
                        <option value="$5,000+">$5,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-space text-gray-300 uppercase tracking-wider mb-2">
                      Project Details & Requirements
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project goals, timelines, and tech preferences..."
                      className="w-full px-4 py-3.5 rounded-xl glass-input text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-slate-950 font-space font-extrabold text-sm uppercase tracking-wider shadow-neonCyan hover:opacity-95 transition-opacity"
                  >
                    <span>Transmit Message</span>
                    <Send size={18} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
