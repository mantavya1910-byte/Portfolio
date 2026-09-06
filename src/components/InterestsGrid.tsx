import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';
import { Cloud, Sparkles, Cpu, Rocket, BookOpen, Compass, LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Cloud,
  Sparkles,
  Cpu,
  Rocket,
  BookOpen,
  Compass,
};

export const InterestsGrid: React.FC = () => {
  return (
    <section id="interests" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 border-b border-white/[0.06] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-300 text-xs font-mono-tag tracking-widest uppercase mb-3 shadow-sm">
            <Compass className="w-3.5 h-3.5 text-emerald-400" />
            <span>Curiosity &amp; Focus Domains</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-white">
            Exploration &amp; Technical Interests
          </h2>
        </div>
        <p className="text-sm text-zinc-400 font-mono-tag max-w-md">
          A multidimensional look into what inspires my engineering philosophy, technical curiosity, and personal growth.
        </p>
      </div>

      {/* Grid of Interests */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resumeData.interests.map((item, idx) => {
          const Icon = iconMap[item.iconName] || Sparkles;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, filter: 'blur(8px)', y: 20 }}
              whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel p-6 rounded-2xl border border-white/[0.08] hover:border-white/[0.2] transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-emerald-400 group-hover:border-emerald-400/30 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono-tag px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-400 uppercase tracking-wider">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white group-hover:text-zinc-100">
                  {item.title}
                </h3>
                <div className="text-xs font-mono-tag text-zinc-400 mb-2">
                  {item.subtitle}
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono-tag text-zinc-500">
                <span>Domain #{idx + 1}</span>
                <span className="opacity-0 group-hover:opacity-100 text-blue-400 transition-opacity">
                  Active Exploration &rarr;
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
