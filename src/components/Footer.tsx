import React from 'react';
import { resumeData } from '../data/resumeData';
import { Cloud, ArrowUp, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/[0.06] bg-[#000000] py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Branding & Status */}
        <div className="flex flex-col items-center md:items-start gap-1 text-center md:text-left">
          <div className="flex items-center gap-2">
            <span className="font-mono-tag text-xs text-zinc-300 font-bold uppercase tracking-widest">
              &copy; {currentYear} {resumeData.personal.name}
            </span>
            <span className="text-zinc-600">&bull;</span>
            <span className="text-zinc-500 font-mono-tag text-[10px] uppercase">
              All Rights Reserved
            </span>
          </div>
          <p className="text-[11px] font-mono-tag text-zinc-500">
            Engineered with React 19, Tailwind CSS, Framer Motion &amp; AWS S3 + CloudFront CDN
          </p>
        </div>

        {/* Center AWS Architecture Indicators */}
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.02] border border-white/[0.06] text-[10px] font-mono-tag text-zinc-400">
            <Cloud className="w-3 h-3 text-amber-400" />
            <span>AWS Edge Distribution</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.02] border border-white/[0.06] text-[10px] font-mono-tag text-zinc-400">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>HTTPS / TLS 1.3</span>
          </div>
        </div>

        {/* Right Scroll To Top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-xs font-mono-tag text-zinc-400 hover:text-white px-3 py-1.5 rounded-full border border-white/10 hover:border-white/30 transition-all"
        >
          <span>Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};
