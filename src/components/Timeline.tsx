import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { resumeData, TimelineItem } from '../data/resumeData';
import { Briefcase, GraduationCap, Users, Calendar, MapPin, CheckCircle2, Trophy } from 'lucide-react';

export const Timeline: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'experience' | 'club' | 'education' | 'hackathon'>('all');

  const filteredItems = resumeData.timeline.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.type === activeFilter;
  });

  const getIcon = (type: TimelineItem['type']) => {
    switch (type) {
      case 'hackathon':
        return <Trophy className="w-4 h-4 text-purple-400" />;
      case 'experience':
        return <Briefcase className="w-4 h-4 text-blue-400" />;
      case 'club':
        return <Users className="w-4 h-4 text-amber-400" />;
      case 'education':
        return <GraduationCap className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <section id="timeline" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 border-b border-white/[0.06] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/25 bg-blue-500/[0.08] text-blue-300 text-xs font-mono-tag tracking-widest uppercase mb-3 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span>Professional Journey</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-white">
            Experience &amp; Milestones
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#121216] border border-white/[0.08] self-start sm:self-auto">
          {[
            { key: 'all', label: 'All' },
            { key: 'hackathon', label: 'Hackathons & Wins' },
            { key: 'club', label: 'Leadership' },
            { key: 'education', label: 'Education' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key as any)}
              className={`font-mono-tag text-xs px-3 py-1.5 rounded-md transition-all ${
                activeFilter === tab.key
                  ? 'bg-white text-black font-semibold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Items List */}
      <div className="relative border-l border-white/10 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-12">
        {filteredItems.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, filter: 'blur(6px)', y: 25 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="relative group"
          >
            {/* Timeline Connector Dot */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-[#000000] border border-white/20 flex items-center justify-center group-hover:border-blue-400 transition-colors">
              {getIcon(item.type)}
            </div>

            {/* Main Content Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08] hover:border-white/[0.18] transition-all">
              {/* Header Details */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {item.role}
                  </h3>
                  <div className="text-sm font-medium text-zinc-300 flex items-center gap-2 mt-0.5">
                    <span>{item.organization}</span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1 text-xs text-zinc-500 font-mono-tag">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </span>
                    )}
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-mono-tag px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300 self-start sm:self-auto">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{item.period}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
                {item.description}
              </p>

              {/* Key Achievements Bullets */}
              {item.achievements.length > 0 && (
                <div className="mt-4 space-y-2">
                  {item.achievements.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-400">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400/80 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Skills Tags */}
              {item.skills.length > 0 && (
                <div className="mt-5 pt-4 border-t border-white/[0.05] flex flex-wrap gap-2">
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="font-mono-tag text-[11px] px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-zinc-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
