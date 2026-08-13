import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Search, Map, Layout, Code, TrendingUp, Zap, CheckCircle2, Rocket, ShieldCheck, Sparkles } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/portfolioData';

export const WorkProcessSection: React.FC = () => {
  const iconMap: Record<string, any> = {
    Compass, Search, Map, Layout, Code, TrendingUp, Zap, CheckCircle2, Rocket, ShieldCheck
  };

  return (
    <section id="process" className="relative min-h-screen py-24 px-6 flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-purple-500/30 text-xs font-space font-semibold text-purple-400 uppercase tracking-widest mb-3">
            <Sparkles size={14} />
            Execution Protocol • Work Process
          </div>
          <h2 className="text-4xl sm:text-6xl font-space font-extrabold text-white">
            10-Step <span className="text-gradient-purple">Precision Workflow</span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400 text-sm sm:text-base font-inter">
            A standardized engineering process ensuring transparent communication, rapid iteration, and zero post-launch bugs.
          </p>
        </div>

        {/* Process Steps Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = iconMap[step.icon] || Code;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="p-5 rounded-2xl glass-card flex flex-col justify-between group hover:border-purple-500/50"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-space font-extrabold text-cyan-400">
                      STEP 0{step.step}
                    </span>
                    <div className="p-2 rounded-xl bg-purple-950/60 text-purple-400">
                      <Icon size={18} />
                    </div>
                  </div>
                  <h3 className="text-base font-space font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                    {step.title}
                  </h3>
                  <span className="text-[11px] font-sora text-purple-300 block mb-2">
                    {step.subtitle}
                  </span>
                  <p className="text-xs font-inter text-gray-400 leading-normal">
                    {step.description}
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
