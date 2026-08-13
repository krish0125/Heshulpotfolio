import React from 'react';
import { ArrowUp, Github, Linkedin, Instagram, Mail, Heart } from 'lucide-react';
import { DEVELOPER_INFO } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#03050E] border-t border-cyan-500/20 pt-16 pb-12 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Brand Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00E5FF] to-[#7C3AED] p-0.5 shadow-neonCyan">
            <div className="w-full h-full bg-[#050816] rounded-[10px] flex items-center justify-center font-space font-extrabold text-cyan-400 text-base">
              HP
            </div>
          </div>
          <span className="font-space font-extrabold text-2xl text-white">
            {DEVELOPER_INFO.name}
          </span>
        </div>

        <h3 className="text-xl sm:text-3xl font-space font-extrabold text-gradient-cyan max-w-lg mb-2">
          Thank You • Let's Build Something Amazing Together
        </h3>
        <p className="text-xs sm:text-sm font-inter text-gray-400 max-w-md mb-8">
          Full Stack Engineering, Custom E-Commerce, Technical SEO & Digital Growth Partnership.
        </p>

        {/* Social Links Row */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-gray-300 hover:text-[#00E5FF] hover:border-cyan-500/50 transition-colors"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-gray-300 hover:text-[#00E5FF] hover:border-cyan-500/50 transition-colors"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-gray-300 hover:text-[#00E5FF] hover:border-cyan-500/50 transition-colors"
          >
            <Instagram size={20} />
          </a>
          <a
            href={`mailto:${DEVELOPER_INFO.email}`}
            className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-gray-300 hover:text-[#00E5FF] hover:border-cyan-500/50 transition-colors"
          >
            <Mail size={20} />
          </a>
        </div>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-cyan-500/30 text-xs font-space text-cyan-300 hover:text-white hover:border-cyan-400 transition-colors mb-8"
        >
          <span>Back To Top</span>
          <ArrowUp size={14} />
        </button>

        {/* Copyright */}
        <div className="text-xs font-inter text-gray-500 flex flex-wrap items-center justify-center gap-2">
          <span>© {new Date().getFullYear()} {DEVELOPER_INFO.name}. All Rights Reserved.</span>
          <span>•</span>
          <span className="flex items-center gap-1 text-gray-400">
            Engineered with <Heart size={12} className="text-cyan-400 fill-cyan-400" /> for Awwwards-Level Digital Excellence.
          </span>
        </div>
      </div>
    </footer>
  );
};
