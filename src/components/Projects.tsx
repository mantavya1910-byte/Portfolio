import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { resumeData, ProjectItem } from '../data/resumeData';
import { ProjectModal } from './ProjectModal';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="builds" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 border-b border-white/[0.06] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-purple-500/25 bg-purple-500/[0.08] text-purple-300 text-xs font-mono-tag tracking-widest uppercase mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Featured Systems &amp; Builds</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-white">
            Architectures &amp; Products
          </h2>
        </div>
        <p className="text-sm text-zinc-400 font-mono-tag max-w-md">
          A curated selection of cloud systems, software applications, and interactive builds engineered with modern standards.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resumeData.projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, filter: 'blur(8px)', y: 25 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: idx * 0.12 }}
            onClick={() => setSelectedProject(project)}
            className="group relative cursor-pointer glass-panel p-6 sm:p-7 rounded-2xl border border-white/[0.08] hover:border-white/[0.22] transition-all flex flex-col justify-between hover:-translate-y-1 duration-300"
          >
            {/* Top Category & Featured Tag */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono-tag px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300 uppercase tracking-wider">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono-tag px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400">
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>FEATURED</span>
                  </span>
                )}
              </div>

              {/* Title & Arrow */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="font-editorial text-2xl sm:text-3xl text-white group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <span className="p-1.5 rounded-full border border-white/10 text-zinc-400 group-hover:text-white group-hover:border-white/30 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3 mb-5">
                {project.description}
              </p>
            </div>

            {/* Bottom Tech Stack & Metrics */}
            <div>
              {project.metrics && (
                <div className="mb-4 text-xs font-mono-tag text-emerald-400 flex items-center gap-1.5 bg-emerald-500/[0.05] border border-emerald-500/10 px-2.5 py-1 rounded-md w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>{project.metrics}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                {project.techStack.slice(0, 4).map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="font-mono-tag text-[10px] px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 4 && (
                  <span className="font-mono-tag text-[10px] px-1.5 py-0.5 text-zinc-500">
                    +{project.techStack.length - 4}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal Popup */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
