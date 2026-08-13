import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Zap, Code, Award, Target, Sparkles } from 'lucide-react';
import { DEVELOPER_INFO } from '../../data/portfolioData';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      title: "2+ Years Experience",
      description: "Proven track record delivering commercial web applications, custom e-commerce stores, and high-converting portals.",
      icon: Award,
      color: "from-[#00E5FF] to-[#0099FF]"
    },
    {
      title: "Problem Solver",
      description: "Tackling complex business challenges, custom backend logic, and API integrations with elegant engineering.",
      icon: Target,
      color: "from-[#7C3AED] to-[#FF007A]"
    },
    {
      title: "Modern Web Developer",
      description: "Mastering React, WordPress, Shopify Liquid, PHP 8+, and Laravel for flexible, future-proof architectures.",
      icon: Code,
      color: "from-[#00FFB2] to-[#00E5FF]"
    },
    {
      title: "Performance Focused",
      description: "Delivering 98+ Google Core Web Vitals scores, instant page transitions, and ultra-compressed digital assets.",
      icon: Zap,
      color: "from-[#FFD700] to-[#FF9900]"
    },
  ];

  return (
    <section id="about" className="relative min-h-screen py-24 px-6 flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs font-space font-semibold text-cyan-400 uppercase tracking-widest mb-3">
            <Sparkles size={14} />
            Digital Portal • About Heshul
          </div>
          <h2 className="text-4xl sm:text-6xl font-space font-extrabold text-white">
            Architecting <span className="text-gradient-cyan">High-Impact</span> Solutions
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400 text-sm sm:text-base font-inter">
            Inside the digital portal: Combining full-stack engineering precision with strategic digital growth to elevate brands globally.
          </p>
        </div>

        {/* Bio Glass Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-8 sm:p-10 rounded-3xl glass-card relative overflow-hidden mb-12"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00E5FF]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <h3 className="text-2xl sm:text-3xl font-space font-bold text-white mb-4">
                Hi, I'm <span className="text-cyan-400">Heshul Patel</span> — Your Digital Growth Partner.
              </h3>
              <p className="text-gray-300 font-inter text-sm sm:text-base leading-relaxed mb-6">
                {DEVELOPER_INFO.bio}
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-space font-semibold text-cyan-300">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/40 border border-cyan-500/30">
                  <CheckCircle2 size={14} className="text-[#00FFB2]" /> Clean Architecture
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-950/40 border border-purple-500/30">
                  <CheckCircle2 size={14} className="text-[#00FFB2]" /> 60 FPS Smooth UX
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30">
                  <CheckCircle2 size={14} className="text-[#00FFB2]" /> SEO-Ready Web Apps
                </span>
              </div>
            </div>

            {/* Quick Contact Card */}
            <div className="p-6 rounded-2xl bg-slate-950/80 border border-cyan-500/20 backdrop-blur-md flex flex-col justify-center">
              <span className="text-xs font-space text-cyan-400 uppercase tracking-widest">Direct Contact</span>
              <span className="text-lg font-space font-bold text-white mt-1">{DEVELOPER_INFO.phone}</span>
              <span className="text-sm font-inter text-gray-400">{DEVELOPER_INFO.email}</span>
              <a
                href="#contact"
                className="mt-4 py-2.5 px-4 rounded-xl bg-[#00E5FF] text-slate-950 font-space font-bold text-xs text-center uppercase tracking-wider hover:opacity-90 transition-opacity"
              >
                Send Message
              </a>
            </div>
          </div>
        </motion.div>

        {/* Core Pillars 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-6 rounded-2xl glass-card flex items-start gap-4"
              >
                <div className={`p-3.5 rounded-xl bg-gradient-to-tr ${pillar.color} text-slate-950 shadow-md`}>
                  <Icon size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-space font-bold text-white">{pillar.title}</h4>
                  <p className="mt-2 text-sm font-inter text-gray-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
