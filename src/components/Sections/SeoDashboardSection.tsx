import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Zap, Search, ShieldCheck, BarChart3, Globe2, CheckCircle2 } from 'lucide-react';

export const SeoDashboardSection: React.FC = () => {
  const seoPillars = [
    { name: "Technical SEO", desc: "Crawlability, Robots.txt, Sitemap.xml & Site Architecture" },
    { name: "On Page SEO", desc: "Target Keyword Optimization, H1-H6 Hierarchy & Semantic Content" },
    { name: "Off Page SEO", desc: "High Domain Authority Backlinks & Brand Mentions Strategy" },
    { name: "Local SEO", desc: "Google Business Profile Optimization & Geo-Targeted Citations" },
    { name: "Core Web Vitals", desc: "LCP, FID & CLS Tuning for 95+ Mobile Lighthouse Scores" },
    { name: "Schema.org Markup", desc: "Rich Snippet JSON-LD Structured Data for Instant Indexing" },
  ];

  return (
    <section id="seo" className="relative min-h-screen py-24 px-6 flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-emerald-500/30 text-xs font-space font-semibold text-emerald-400 uppercase tracking-widest mb-3">
            <TrendingUp size={14} />
            Search Engine Engine • Growth Analytics
          </div>
          <h2 className="text-4xl sm:text-6xl font-space font-extrabold text-white">
            Dominate <span className="text-gradient-cyan">Google Rankings</span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400 text-sm sm:text-base font-inter">
            Scientific search engine optimization engineered to drive organic traffic, top positions, and sustainable revenue.
          </p>
        </div>

        {/* Dashboard Simulation Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {/* Left Metrics Cards */}
          <div className="space-y-4 flex flex-col justify-between">
            <div className="p-6 rounded-2xl glass-card border-cyan-500/30">
              <span className="text-xs font-space text-gray-400 uppercase">Google Lighthouse Score</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl font-space font-extrabold text-[#00FFB2]">99</span>
                <span className="text-sm font-space text-gray-400">/ 100</span>
              </div>
              <p className="text-xs font-inter text-gray-400 mt-2">Mobile & Desktop Performance</p>
            </div>

            <div className="p-6 rounded-2xl glass-card border-purple-500/30">
              <span className="text-xs font-space text-gray-400 uppercase">Average Organic Growth</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl font-space font-extrabold text-gradient-cyan">+320%</span>
              </div>
              <p className="text-xs font-inter text-gray-400 mt-2">Search Impressions in 90 Days</p>
            </div>

            <div className="p-6 rounded-2xl glass-card border-emerald-500/30">
              <span className="text-xs font-space text-gray-400 uppercase">Page Load Time</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl font-space font-extrabold text-cyan-400">0.7s</span>
              </div>
              <p className="text-xs font-inter text-gray-400 mt-2">First Contentful Paint (FCP)</p>
            </div>
          </div>

          {/* Center Interactive Graph Visualizer */}
          <div className="lg:col-span-2 p-8 rounded-3xl glass-card relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-400">
                  <BarChart3 size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-space font-bold text-white">Google Search Console Telemetry</h3>
                  <span className="text-xs font-inter text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> Real-time Indexing & Traffic Surges
                  </span>
                </div>
              </div>
              <span className="text-xs font-space px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300">
                Live Data
              </span>
            </div>

            {/* Simulated Animated Graph Area */}
            <div className="relative h-56 w-full flex items-end justify-between gap-2 pt-8 pb-2 px-2 border-b border-slate-700/50">
              {[35, 45, 60, 52, 70, 85, 95, 110, 130, 150, 180, 220].map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(val / 220) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.05 }}
                    className="w-full rounded-t-lg bg-gradient-to-t from-[#7C3AED] via-[#00E5FF] to-[#00FFB2] opacity-80 group-hover:opacity-100 shadow-neonCyan transition-opacity"
                  />
                  <span className="text-[10px] font-space text-gray-500">M{idx + 1}</span>
                </div>
              ))}
            </div>

            {/* Bottom Status Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between text-xs font-space text-gray-400 gap-4">
              <span>Robots.txt & Sitemap: <span className="text-emerald-400">Verified</span></span>
              <span>Schema JSON-LD: <span className="text-cyan-400">Validated</span></span>
              <span>GBP Optimization: <span className="text-purple-400">100% Active</span></span>
            </div>
          </div>
        </div>

        {/* SEO Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {seoPillars.map((pillar) => (
            <div key={pillar.name} className="p-6 rounded-2xl glass-card flex items-start gap-3">
              <CheckCircle2 size={20} className="text-[#00FFB2] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-base font-space font-bold text-white">{pillar.name}</h4>
                <p className="text-xs font-inter text-gray-400 mt-1">{pillar.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
