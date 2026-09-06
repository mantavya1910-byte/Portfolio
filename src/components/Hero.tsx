import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';
import { ArrowDown, ShieldCheck, Terminal } from 'lucide-react';

interface HeroProps {}

export const Hero: React.FC<HeroProps> = () => {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Top Bracket Philosophy */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/12 bg-white/[0.04] backdrop-blur-md shadow-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
          <span className="font-mono-tag text-xs text-zinc-200 tracking-wide">
            &ldquo;{resumeData.personal.quote.text}&rdquo;{resumeData.personal.quote.author ? ` — ${resumeData.personal.quote.author}` : ''}
          </span>
        </motion.div>
      </div>

      {/* Main Editorial Headline & Avatar */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)', y: 25 }}
        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-8 max-w-5xl"
      >
        <div className="space-y-4 max-w-3xl">
          <h1 className="font-editorial text-5xl sm:text-7xl md:text-8xl font-normal tracking-tight text-white leading-[1.05]">
            {resumeData.personal.name}
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-zinc-400 font-light leading-relaxed">
            {resumeData.personal.tagline}
          </p>
        </div>

        {/* Editorial Profile Headshot Frame */}
        <div className="relative group shrink-0 self-start md:self-center">
          <div className="w-52 h-72 sm:w-64 sm:h-88 md:w-72 md:h-96 lg:w-80 lg:h-[26rem] rounded-3xl border border-white/20 p-1.5 bg-gradient-to-b from-white/15 to-transparent group-hover:border-blue-400/50 transition-all duration-300 shadow-2xl overflow-hidden glass-panel">
            <img
              src={resumeData.personal.avatarUrl || '/images/profile.jpg'}
              alt={resumeData.personal.name}
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
                const parent = (e.target as HTMLElement).parentElement;
                if (parent && !parent.querySelector('.avatar-fallback')) {
                  const fallback = document.createElement('div');
                  fallback.className = 'avatar-fallback w-full h-full rounded-2xl bg-[#08080a] flex flex-col items-center justify-center text-center p-4 border border-dashed border-white/20';
                  fallback.innerHTML = `<span class="font-editorial text-6xl text-white italic font-bold leading-none">M</span><span class="font-mono-tag text-xs text-zinc-500 uppercase mt-2">[ Profile Pic ]</span>`;
                  parent.appendChild(fallback);
                }
              }}
              className="w-full h-full object-cover rounded-2xl scale-[1.95] origin-[40%_52%] group-hover:scale-[2.05] transition-all duration-700"
            />
          </div>
          <div className="absolute -bottom-3 -right-3 px-3.5 py-1.5 rounded-full bg-black/95 border border-emerald-500/40 text-xs font-mono-tag text-emerald-400 flex items-center gap-2 shadow-2xl backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>VIT '29</span>
          </div>
        </div>
      </motion.div>

      {/* Quick Bio Summary & Location */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-6 flex flex-wrap items-center gap-y-2 gap-x-6 text-sm text-zinc-400 font-mono-tag"
      >
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-zinc-500" />
          <span>{resumeData.personal.university.degree}</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>{resumeData.personal.university.name}</span>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="mt-8 flex flex-wrap items-center gap-4"
      >
        <a
          href="#builds"
          className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-sm font-mono-tag hover:bg-zinc-200 transition-all shadow-lg hover:shadow-white/10"
        >
          <span>Explore Selected Builds</span>
          <span className="inline-block transition-transform duration-300 group-hover:translate-y-0.5">
            &darr;
          </span>
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 text-sm font-mono-tag hover:bg-white/[0.08] hover:border-white/30 transition-all backdrop-blur-sm"
        >
          <span>Get In Touch &rarr;</span>
        </a>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="mt-16 flex items-center gap-2 text-zinc-500 text-xs font-mono-tag"
      >
        <span>[ SCROLL TO EXPLORE TIMELINE &amp; BUILDS ]</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce text-zinc-400" />
      </motion.div>
    </section>
  );
};
