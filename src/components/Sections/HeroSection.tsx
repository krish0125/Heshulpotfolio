import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Code2, Rocket, FileText, CheckCircle2 } from 'lucide-react';
import { DEVELOPER_INFO } from '../../data/portfolioData';

export const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-[#00E5FF]/15 via-[#7C3AED]/20 to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-cyan-500/30 backdrop-blur-md mb-6 shadow-neonCyan"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#00FFB2] animate-ping" />
          <span className="text-xs font-sora font-semibold text-cyan-300 tracking-wider">
            Available for International Projects & Growth Roles
          </span>
        </motion.div>

        {/* Main Title Reveal */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-space font-extrabold tracking-tight leading-none text-white"
        >
          HESHUL <span className="text-gradient-cyan">PATEL</span>
        </motion.h1>

        {/* Subtitles & Roles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-3 text-lg sm:text-2xl font-sora font-semibold text-cyan-400"
        >
          <span className="text-white">Full Stack Web Developer</span>
          <span className="text-purple-500">•</span>
          <span className="text-gradient-purple">Digital Growth Partner</span>
        </motion.div>

        {/* Tech Stack Pills */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2 max-w-2xl"
        >
          {["WordPress", "Shopify", "PHP", "Laravel", "React.js", "Technical SEO", "Growth Strategy"].map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1.5 rounded-lg bg-slate-900/60 border border-slate-700/60 text-xs font-space text-gray-300 shadow-sm"
            >
              {tech}
            </span>
          ))}
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-6 max-w-2xl text-sm sm:text-base font-inter text-gray-400 leading-relaxed"
        >
          {DEVELOPER_INFO.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#00E5FF] via-[#7C3AED] to-[#00FFB2] text-slate-950 font-space font-extrabold text-sm tracking-wider uppercase shadow-neonCyan hover:scale-105 transition-transform"
          >
            <span>Explore Projects</span>
            <Rocket size={18} />
          </a>

          <a
            href="#contact"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-slate-900/90 border border-cyan-500/40 text-white font-space font-bold text-sm tracking-wider uppercase backdrop-blur-md hover:border-cyan-400 hover:bg-slate-800/90 transition-all"
          >
            <span>Hire Me</span>
            <ArrowRight size={18} className="text-[#00E5FF]" />
          </a>
        </motion.div>

        {/* Quick Highlights Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.0 }}
          className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl"
        >
          {DEVELOPER_INFO.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-950/60 border border-cyan-500/15 backdrop-blur-md flex flex-col items-center text-center shadow-glass"
            >
              <span className="text-2xl font-space font-bold text-gradient-cyan">
                {stat.value}
              </span>
              <span className="text-xs font-sora text-gray-400 mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Mouse Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-70"
      >
        <span className="text-[10px] font-space tracking-widest text-cyan-400 uppercase">Scroll to Fly</span>
        <div className="w-5 h-9 rounded-full border-2 border-cyan-500/40 flex items-start justify-center p-1">
          <div className="w-1.5 h-3 rounded-full bg-[#00E5FF]" />
        </div>
      </motion.div>
    </section>
  );
};
