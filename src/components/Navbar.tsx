import React, { useState, useEffect } from 'react';
import { resumeData } from '../data/resumeData';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {}

export const Navbar: React.FC<NavbarProps> = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Timeline', href: '#timeline' },
    { label: 'Builds', href: '#builds' },
    { label: 'Interests', href: '#interests' },
    { label: 'Profile', href: '#profile' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#000000]/85 backdrop-blur-md border-b border-white/[0.06] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Left Brand / Identity */}
        <a href="#" className="group flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center bg-white/[0.03] group-hover:border-white/40 transition-colors">
            <span className="font-editorial italic text-lg leading-none font-bold text-white">
              {resumeData.personal.name.charAt(0)}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-mono-tag text-xs tracking-widest text-zinc-200 uppercase font-semibold">
              {resumeData.personal.name}
            </span>
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono-tag">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{resumeData.personal.contact.status}</span>
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 border border-white/[0.12] rounded-full p-1.5 bg-[#08080a]/90 backdrop-blur-xl shadow-2xl shadow-black/80">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium px-4 py-1.5 text-zinc-400 hover:text-white rounded-full transition-all duration-300 hover:bg-white/[0.08] hover:shadow-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="flex items-center gap-1.5 text-xs font-mono-tag px-4 py-2 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-all shadow-md hover:shadow-white/10"
          >
            <span>Let&rsquo;s Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg border border-white/10 text-zinc-300 hover:text-white cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#08080a] border-b border-white/10 px-6 py-5 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-mono-tag text-sm text-zinc-300 hover:text-white py-1 flex items-center justify-between border-b border-white/[0.04]"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 text-xs font-mono-tag py-2.5 rounded-full bg-white text-black font-semibold"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
