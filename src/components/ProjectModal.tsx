import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectItem } from '../data/resumeData';
import { X, ExternalLink, Layers, Zap, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-[#050507] border border-white/20 rounded-2xl shadow-2xl p-6 sm:p-8 z-10 my-8 overflow-hidden"
        >
          {/* Top Banner & Close Button */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <span className="font-mono-tag text-xs text-blue-400 tracking-wider uppercase">
                [ {project.category} ]
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl text-white mt-1">
                {project.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full border border-white/10 text-zinc-400 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Architecture Summary Callout */}
          {project.architectureSummary && (
            <div className="mb-6 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center gap-3">
              <Layers className="w-5 h-5 text-amber-400 shrink-0" />
              <div className="text-xs font-mono-tag text-zinc-300">
                <span className="text-zinc-500 uppercase block text-[10px]">Cloud System Architecture</span>
                {project.architectureSummary}
              </div>
            </div>
          )}

          {/* Long Description */}
          <div className="space-y-3 mb-6">
            <h4 className="text-xs font-mono-tag text-zinc-400 uppercase tracking-wider">
              Overview &amp; Purpose
            </h4>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {project.longDescription}
            </p>
          </div>

          {/* Key Engineering Highlights */}
          {project.highlights.length > 0 && (
            <div className="mb-6 space-y-3">
              <h4 className="text-xs font-mono-tag text-zinc-400 uppercase tracking-wider">
                Engineering Highlights &amp; Metrics
              </h4>
              <div className="space-y-2">
                {project.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Pills */}
          <div className="mb-8">
            <h4 className="text-xs font-mono-tag text-zinc-400 uppercase tracking-wider mb-2.5">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs font-mono-tag px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.08]">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs font-mono-tag hover:bg-zinc-200 transition-all shadow-md hover:shadow-white/10 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 fill-black" />
                <span>{project.liveUrl.includes('itch.io') ? 'Play on Itch.io' : 'Live Deployment'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/[0.04] text-white text-xs font-mono-tag hover:bg-white/10 hover:border-white/40 transition-colors cursor-pointer"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
