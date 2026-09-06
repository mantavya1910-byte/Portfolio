import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';
import { GraduationCap, Award, Code2, ExternalLink } from 'lucide-react';

interface BuilderProfileProps {}

export const BuilderProfile: React.FC<BuilderProfileProps> = () => {
  return (
    <section id="profile" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 border-b border-white/[0.06] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/25 bg-blue-500/[0.08] text-blue-300 text-xs font-mono-tag tracking-widest uppercase mb-3 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span>Profile &amp; Capabilities</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-white">
            Identity, Skills &amp; Philosophy
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Biography & Education (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Academic Profile Card */}
          <motion.div
            initial={{ opacity: 0, filter: 'blur(8px)', y: 20 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-6 rounded-2xl border border-white/[0.08]"
          >
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/[0.08] border border-emerald-500/20 text-xs font-mono-tag text-emerald-400 uppercase tracking-wider mb-4">
              <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
              <span>Academic Identity</span>
            </div>

            <h3 className="text-xl font-semibold text-white">
              {resumeData.personal.university.degree}
            </h3>
            <p className="text-sm font-medium text-zinc-300 mt-1">
              {resumeData.personal.university.name}
            </p>
            <div className="flex items-center justify-between text-xs font-mono-tag text-zinc-500 mt-3 pt-3 border-t border-white/[0.05]">
              <span>Batch: {resumeData.personal.university.gradYear}</span>
              <span>{resumeData.personal.university.location}</span>
            </div>
          </motion.div>

          {/* Philosophy Quote Callout */}
          <motion.div
            initial={{ opacity: 0, filter: 'blur(8px)', y: 20 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel p-6 rounded-2xl border border-blue-500/20 bg-blue-500/[0.02]"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[11px] font-mono-tag tracking-wider uppercase mb-3">
              <span>Core Motto</span>
            </div>
            <blockquote className="font-editorial text-2xl sm:text-3xl text-white italic">
              &ldquo;{resumeData.personal.quote.text}&rdquo;
            </blockquote>
            {resumeData.personal.quote.author && (
              <div className="text-right text-xs font-mono-tag text-zinc-400 mt-2">
                &mdash; {resumeData.personal.quote.author}
              </div>
            )}
          </motion.div>

          {/* Biography Card */}
          <motion.div
            initial={{ opacity: 0, filter: 'blur(8px)', y: 20 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300 text-[11px] font-mono-tag tracking-wider uppercase">
              <span>Biography &amp; Vision</span>
            </div>
            {resumeData.personal.bioParagraphs.map((para, pIdx) => (
              <p key={pIdx} className="text-sm text-zinc-300 leading-relaxed">
                {para}
              </p>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Technical Skills Matrix & Certifications (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Skills Matrix */}
          <motion.div
            initial={{ opacity: 0, filter: 'blur(8px)', y: 20 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08]"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[11px] font-mono-tag tracking-wider uppercase">
                <span>Technical Skills Matrix</span>
              </div>
              <span className="text-[11px] font-mono-tag text-zinc-500">
                Core Stack &amp; Tooling
              </span>
            </div>

            <div className="space-y-6">
              {resumeData.skillsData.map((cat, cIdx) => (
                <div key={cIdx} className="space-y-2.5">
                  <div className="text-xs font-mono-tag text-zinc-300 font-semibold uppercase tracking-wider flex items-center gap-2">
                    <Code2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>{cat.category}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className={`text-xs font-mono-tag px-3 py-1.5 rounded-lg border transition-all ${
                          skill.highlight
                            ? 'bg-blue-500/10 border-blue-500/30 text-white font-medium shadow-sm'
                            : 'bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications Card */}
          <motion.div
            initial={{ opacity: 0, filter: 'blur(8px)', y: 20 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel p-6 rounded-2xl border border-white/[0.08]"
          >
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-mono-tag text-amber-300 uppercase tracking-wider mb-4">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>Verified Certifications</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {resumeData.certifications.map((cert, idx) => {
                const isClickable = Boolean(cert.credentialUrl);
                const CardComponent = isClickable ? 'a' : 'div';
                return (
                  <CardComponent
                    key={idx}
                    {...(isClickable
                      ? {
                          href: cert.credentialUrl,
                          target: '_blank',
                          rel: 'noopener noreferrer',
                        }
                      : {})}
                    className={`group p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/20 transition-all flex flex-col justify-between ${
                      isClickable ? 'cursor-pointer hover:bg-white/[0.04]' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-mono-tag px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium">
                          {cert.badgeText || 'VERIFIED'}
                        </span>
                        <span className="text-xs font-mono-tag text-zinc-500">{cert.date}</span>
                      </div>
                      <div className="flex items-start justify-between gap-1 mt-2">
                        <h4 className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                          {cert.title}
                        </h4>
                        {isClickable && (
                          <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-blue-400 transition-colors shrink-0 mt-0.5" />
                        )}
                      </div>
                      <p className="text-xs text-zinc-400 mt-1 font-mono-tag">
                        {cert.issuer}
                      </p>
                    </div>

                    {isClickable && (
                      <div className="mt-3 pt-2 border-t border-white/[0.04] text-[11px] font-mono-tag text-blue-400 opacity-80 group-hover:opacity-100 transition-opacity">
                        Verify Authenticity &rarr;
                      </div>
                    )}
                  </CardComponent>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
