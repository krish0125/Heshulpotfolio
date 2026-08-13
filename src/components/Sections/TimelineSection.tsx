import React from 'react';
import { motion } from 'framer-motion';
import { GitCommit, Sparkles, CheckCircle2 } from 'lucide-react';
import { TIMELINE_DATA } from '../../data/portfolioData';

export const TimelineSection: React.FC = () => {
  return (
    <section id="timeline" className="relative min-h-screen py-24 px-6 flex items-center justify-center">
      <div className="max-w-4xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs font-space font-semibold text-cyan-400 uppercase tracking-widest mb-3">
            <GitCommit size={14} />
            Futuristic Timeline • Experience
          </div>
          <h2 className="text-4xl sm:text-6xl font-space font-extrabold text-white">
            Career & Tech <span className="text-gradient-cyan">Evolution</span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400 text-sm sm:text-base font-inter">
            2+ Years of continuous growth: Evolution from WordPress theme mastery to full-stack React/Laravel engineering & digital partner.
          </p>
        </div>

        {/* Timeline Pipeline Line */}
        <div className="relative border-l-2 border-cyan-500/30 ml-4 sm:ml-32 space-y-12 pl-6 sm:pl-10">
          {TIMELINE_DATA.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Glowing Node Dot on Line */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-[#050816] border-2 border-[#00E5FF] flex items-center justify-center shadow-neonCyan group-hover:scale-125 transition-transform">
                <div className={`w-2 h-2 rounded-full ${item.status === 'active' ? 'bg-[#00FFB2] animate-ping' : 'bg-[#00E5FF]'}`} />
              </div>

              {/* Year Label (Left on larger screens) */}
              <div className="sm:absolute sm:-left-36 sm:top-1.5 font-space font-extrabold text-lg sm:text-sm text-cyan-400 mb-2 sm:mb-0">
                {item.year}
              </div>

              {/* Content Box */}
              <div className="p-6 rounded-2xl glass-card relative">
                <h3 className="text-xl font-space font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                  {item.title}
                </h3>
                <span className="text-xs font-sora font-semibold text-purple-400 block mt-1">
                  {item.subtitle}
                </span>
                <p className="mt-3 text-sm font-inter text-gray-300 leading-relaxed">
                  {item.description}
                </p>

                {/* Acquired Skills */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.skillsAcquired.map((skill) => (
                    <span
                      key={skill}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-cyan-950/40 border border-cyan-500/20 text-[11px] font-space text-cyan-300"
                    >
                      <CheckCircle2 size={12} className="text-[#00FFB2]" /> {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
