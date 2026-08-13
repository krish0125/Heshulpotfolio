import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, ShoppingBag, Server, TrendingUp, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES_DATA, ALL_SERVICES_LIST } from '../../data/portfolioData';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="relative min-h-screen py-24 px-6 flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs font-space font-semibold text-cyan-400 uppercase tracking-widest mb-3">
            <Sparkles size={14} />
            Holographic Vault • Services
          </div>
          <h2 className="text-4xl sm:text-6xl font-space font-extrabold text-white">
            End-To-End <span className="text-gradient-purple">Digital Solutions</span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400 text-sm sm:text-base font-inter">
            From high-converting web engineering to technical search rankings and creative brand growth.
          </p>
        </div>

        {/* Featured Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {SERVICES_DATA.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-8 rounded-3xl glass-card relative overflow-hidden flex flex-col justify-between group"
            >
              {/* Top Glow Accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient}`} />

              <div>
                <span className="text-xs font-space font-bold text-cyan-400 uppercase tracking-wider">
                  {service.category}
                </span>
                <h3 className="text-2xl font-space font-bold text-white mt-2 mb-3 group-hover:text-[#00E5FF] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm font-inter text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="space-y-2.5 mb-8">
                  {service.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-xs font-space text-gray-300">
                      <CheckCircle2 size={14} className="text-[#00FFB2] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Action */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-space font-bold text-[#00E5FF] uppercase tracking-wider group-hover:translate-x-2 transition-transform"
              >
                <span>Request Quotation</span>
                <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Complete Services Badge Matrix */}
        <div className="p-8 rounded-3xl bg-slate-950/70 border border-cyan-500/20 backdrop-blur-md">
          <h3 className="text-center font-space text-lg font-bold text-white mb-6">
            Comprehensive Capabilities Matrix
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {ALL_SERVICES_LIST.map((srv) => (
              <span
                key={srv}
                className="px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700/50 text-xs font-space text-gray-300 hover:border-cyan-400 hover:text-cyan-300 transition-colors"
              >
                {srv}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
