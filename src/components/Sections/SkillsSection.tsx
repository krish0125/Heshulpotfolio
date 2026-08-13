import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Globe, Layers, Code, Palette, Search, GitBranch, Sparkles } from 'lucide-react';
import { SKILLS_DATA } from '../../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'cms', label: 'CMS & E-Commerce' },
    { id: 'growth', label: 'SEO & Growth' },
  ];

  const filteredSkills = selectedCategory === 'all'
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="relative min-h-screen py-24 px-6 flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs font-space font-semibold text-cyan-400 uppercase tracking-widest mb-3">
            <Cpu size={14} />
            3D Tech Galaxy • Tech Stack
          </div>
          <h2 className="text-4xl sm:text-6xl font-space font-extrabold text-white">
            Digital <span className="text-gradient-cyan">Planet</span> & Arsenal
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400 text-sm sm:text-base font-inter">
            Mastery over industry-standard frameworks, full-stack CMS platforms, and technical optimization suites.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl font-space text-xs font-bold tracking-wider uppercase transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-slate-950 shadow-neonCyan scale-105'
                  : 'bg-slate-900/60 border border-cyan-500/20 text-gray-300 hover:border-cyan-400'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-6 rounded-2xl glass-card relative overflow-hidden group"
            >
              {/* Top Row with Color Dot & Skill Name */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full shadow-neonCyan"
                    style={{ backgroundColor: skill.color }}
                  />
                  <h3 className="text-lg font-space font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                    {skill.name}
                  </h3>
                </div>
                <span className="text-xs font-space font-bold text-cyan-400">
                  {skill.level}%
                </span>
              </div>

              {/* Description */}
              <p className="text-xs font-inter text-gray-400 mb-4 min-h-[32px]">
                {skill.description}
              </p>

              {/* Skill Progress Bar Track */}
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-700/50">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${skill.color} 0%, #00E5FF 100%)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
