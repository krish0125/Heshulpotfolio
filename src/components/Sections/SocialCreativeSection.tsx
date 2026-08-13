import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Video, Palette, Share2, Target, Award, ArrowUpRight } from 'lucide-react';
import { CREATIVE_TOOLS } from '../../data/portfolioData';

export const SocialCreativeSection: React.FC = () => {
  const growthServices = [
    { title: "Content Strategy", desc: "Data-driven editorial calendars, viral hook creation & niche positioning.", icon: Target },
    { title: "Creative Design", desc: "Eye-catching social media posts, carousel graphics & brand identity kits.", icon: Palette },
    { title: "Reels & Short Video Editing", desc: "High-retention vertical video edits, subtitles, sound design & transitions via CapCut.", icon: Video },
    { title: "Social Media Management", desc: "Multi-channel distribution, audience engagement & automated posting.", icon: Share2 },
    { title: "Lead Generation", desc: "High-converting funnel landing pages & lead magnet design.", icon: Award },
    { title: "Brand Building", desc: "Consistent cross-platform visual voice and authority building.", icon: Sparkles },
  ];

  return (
    <section id="creative" className="relative min-h-screen py-24 px-6 flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-purple-500/30 text-xs font-space font-semibold text-purple-400 uppercase tracking-widest mb-3">
            <Sparkles size={14} />
            Creative Suite • Social & Media Growth
          </div>
          <h2 className="text-4xl sm:text-6xl font-space font-extrabold text-white">
            Creative <span className="text-gradient-purple">Growth & Media</span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400 text-sm sm:text-base font-inter">
            Elevating your digital presence through high-impact visual design, viral short-form video editing, and strategic social positioning.
          </p>
        </div>

        {/* Tools Spotlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {CREATIVE_TOOLS.map((tool, idx) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-8 rounded-3xl glass-card relative overflow-hidden flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-space font-extrabold text-white group-hover:text-[#00E5FF] transition-colors">
                  {tool.name}
                </span>
                <div
                  className="w-4 h-4 rounded-full shadow-neonPurple"
                  style={{ backgroundColor: tool.color }}
                />
              </div>

              <span className="text-xs font-space font-semibold text-purple-300 uppercase tracking-wider mb-2">
                {tool.type}
              </span>

              <p className="text-sm font-inter text-gray-400 leading-relaxed mb-6">
                {tool.description}
              </p>

              <div className="flex items-center gap-2 text-xs font-space text-[#00FFB2]">
                <span>Optimized Workflow</span>
                <ArrowUpRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Growth Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {growthServices.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.title} className="p-6 rounded-2xl glass-card flex flex-col justify-between">
                <div>
                  <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-400 w-fit mb-4">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-space font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-xs font-inter text-gray-400 leading-relaxed">{service.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
