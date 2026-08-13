import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Zap } from 'lucide-react';
import { ProjectItem } from '../../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl rounded-3xl glass-card border border-cyan-500/40 p-6 sm:p-10 shadow-2xl overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-900/80 border border-slate-700 text-gray-400 hover:text-white hover:border-cyan-400 transition-all z-10"
          >
            <X size={20} />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Image Preview */}
            <div className="relative rounded-2xl overflow-hidden border border-cyan-500/20 group">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/80 border border-cyan-500/30 text-xs font-space font-bold text-cyan-300">
                {project.category}
              </div>
            </div>

            {/* Content Info */}
            <div className="flex flex-col justify-between">
              <div>
                <span className="text-xs font-space font-semibold text-[#00FFB2] uppercase tracking-wider">
                  {project.metrics}
                </span>
                <h3 className="text-2xl sm:text-3xl font-space font-bold text-white mt-2 mb-4">
                  {project.title}
                </h3>
                <p className="text-sm font-inter text-gray-300 leading-relaxed mb-6">
                  {project.fullDetails}
                </p>

                {/* Tech Tags */}
                <div className="mb-8">
                  <h4 className="text-xs font-space text-gray-400 uppercase tracking-widest mb-3">
                    Technologies Employed
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-slate-900/90 border border-cyan-500/20 text-xs font-space text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-slate-950 font-space font-bold text-xs uppercase tracking-wider shadow-neonCyan hover:opacity-90 transition-opacity"
                >
                  <span>Live Preview</span>
                  <ExternalLink size={16} />
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-space font-bold text-xs uppercase tracking-wider hover:border-cyan-400 transition-colors"
                >
                  <span>Source Code</span>
                  <Github size={16} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
