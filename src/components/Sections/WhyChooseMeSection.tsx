import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, TrendingUp, Clock, Code2, Headphones, Sparkles } from 'lucide-react';

export const WhyChooseMeSection: React.FC = () => {
  const reasons = [
    { title: "2+ Years Experience", desc: "Proven track record across global commercial web applications and Shopify stores.", icon: Clock },
    { title: "Modern Technologies", desc: "React, TypeScript, Three.js, Tailwind CSS, PHP 8+, Laravel 10 & Shopify Liquid.", icon: Code2 },
    { title: "Fast Delivery", desc: "Rapid development cycles with strict milestone deadlines and zero quality compromises.", icon: Zap },
    { title: "100% SEO Ready Websites", desc: "Built with Schema.org JSON-LD, Core Web Vitals compliance & instant crawlability.", icon: TrendingUp },
    { title: "Business Driven Solutions", desc: "Architected around conversion rate optimization, sales funnels, and ROI.", icon: ShieldCheck },
    { title: "Long Term Support", desc: "Dedicated ongoing technical maintenance, security updates, and performance tuning.", icon: Headphones },
  ];

  return (
    <section className="relative py-24 px-6 flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs font-space font-semibold text-cyan-400 uppercase tracking-widest mb-3">
            <Sparkles size={14} />
            Competitive Edge • Why Choose Me
          </div>
          <h2 className="text-4xl sm:text-6xl font-space font-extrabold text-white">
            Built For <span className="text-gradient-cyan">Growth & Scale</span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400 text-sm sm:text-base font-inter">
            Why international agencies and growing brands trust Heshul Patel as their primary technical partner.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-8 rounded-3xl glass-card flex flex-col justify-between group"
              >
                <div>
                  <div className="p-3.5 rounded-2xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 w-fit mb-6 group-hover:scale-110 transition-transform">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-space font-bold text-white mb-3 group-hover:text-[#00E5FF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm font-inter text-gray-400 leading-relaxed">
                    {item.desc}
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
