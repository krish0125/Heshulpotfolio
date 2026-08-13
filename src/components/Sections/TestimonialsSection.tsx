import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data/portfolioData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const current = TESTIMONIALS_DATA[currentIndex];

  return (
    <section className="relative py-24 px-6 flex items-center justify-center">
      <div className="max-w-4xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs font-space font-semibold text-cyan-400 uppercase tracking-widest mb-3">
            <Sparkles size={14} />
            Client Reviews • Testimonials
          </div>
          <h2 className="text-4xl sm:text-6xl font-space font-extrabold text-white">
            Trusted By <span className="text-gradient-cyan">Global Leaders</span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400 text-sm sm:text-base font-inter">
            Real feedback from Founders, Agency Owners, and E-Commerce Directors.
          </p>
        </div>

        {/* Carousel Slider Glass Card */}
        <div className="relative p-8 sm:p-12 rounded-3xl glass-card border-cyan-500/30 overflow-hidden">
          <Quote size={80} className="absolute -top-4 -left-4 text-cyan-500/10 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center text-center"
            >
              {/* Rating Stars */}
              <div className="flex gap-1 text-amber-400 mb-6">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} size={20} fill="#FBBF24" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-base sm:text-xl font-inter text-gray-200 leading-relaxed italic max-w-2xl">
                "{current.content}"
              </p>

              {/* Client Avatar & Info */}
              <div className="mt-8 flex items-center gap-4">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-cyan-400 shadow-neonCyan"
                />
                <div className="text-left">
                  <h4 className="text-lg font-space font-bold text-white">{current.name}</h4>
                  <span className="text-xs font-sora text-cyan-400">
                    {current.role} • <span className="text-gray-400">{current.company}</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-slate-900/80 border border-slate-700 text-gray-300 hover:text-white hover:border-cyan-400 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS_DATA.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentIndex === i ? 'bg-[#00E5FF] w-8' : 'bg-slate-700'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-slate-900/80 border border-slate-700 text-gray-300 hover:text-white hover:border-cyan-400 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
