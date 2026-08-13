import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, ExternalLink, Github, Sparkles, ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { ProjectItem } from '../../types';
import { ProjectModal } from '../UI/ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Showcase' },
    { id: 'Shopify / React', label: 'Shopify & React' },
    { id: 'Laravel / PHP', label: 'Laravel Enterprise' },
    { id: 'WordPress / PHP', label: 'WordPress Custom' },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative min-h-screen py-24 px-6 flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs font-space font-semibold text-cyan-400 uppercase tracking-widest mb-3">
            <Layers size={14} />
            3D Hologram Gallery • Portfolio
          </div>
          <h2 className="text-4xl sm:text-6xl font-space font-extrabold text-white">
            Featured <span className="text-gradient-cyan">Projects</span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400 text-sm sm:text-base font-inter">
            A curated selection of high-concurrency applications, headless e-commerce storefronts, and enterprise portals.
          </p>
        </div>

        {/* Category Filter Tabs */}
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

        {/* Hologram Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => setActiveProject(project)}
              className="p-6 rounded-3xl glass-card relative overflow-hidden group cursor-pointer border-cyan-500/20 hover:border-cyan-400"
            >
              {/* Image Banner */}
              <div className="relative h-60 w-full rounded-2xl overflow-hidden mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent opacity-80" />

                {/* Category Badge */}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/80 border border-cyan-500/30 text-xs font-space font-bold text-cyan-300">
                  {project.category}
                </span>

                {/* Metrics Pill */}
                <span className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-xs font-space font-semibold text-[#00FFB2]">
                  {project.metrics}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-space font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                {project.title}
              </h3>
              <p className="text-sm font-inter text-gray-400 mt-2 mb-6 line-clamp-2">
                {project.description}
              </p>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-700 text-[11px] font-space text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* View Details Link */}
              <div className="flex items-center gap-2 text-xs font-space font-bold text-[#00E5FF] uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                <span>Inspect Holographic Details</span>
                <ArrowUpRight size={16} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Window */}
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      </div>
    </section>
  );
};
