import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';
import { Mail, Send, CheckCircle2, ArrowRight, MessageSquare } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './Icons';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setLoading(true);
    // Simulate AWS API Gateway / Lambda dispatch
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const contactLinks = [
    {
      label: 'Email',
      value: resumeData.personal.contact.email,
      href: `mailto:${resumeData.personal.contact.email}`,
      icon: Mail,
      isCustom: false,
    },
    {
      label: 'LinkedIn',
      value: resumeData.personal.contact.linkedinUsername,
      href: resumeData.personal.contact.linkedin,
      icon: LinkedinIcon,
      isCustom: true,
    },
    {
      label: 'GitHub',
      value: resumeData.personal.contact.githubUsername,
      href: resumeData.personal.contact.github,
      icon: GithubIcon,
      isCustom: true,
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 border-b border-white/[0.06] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/25 bg-blue-500/[0.08] text-blue-300 text-xs font-mono-tag tracking-widest uppercase mb-3 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span>Connect &amp; Collaborate</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-white">
            Let&rsquo;s Connect &amp; Build
          </h2>
        </div>
        <p className="text-sm text-zinc-400 font-mono-tag max-w-md">
          Available to discuss cloud systems architecture, software development, research collaborations, or new engineering opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Signature Interactive Cards (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          {contactLinks.map((link, idx) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={idx}
                href={link.href}
                target={link.label !== 'Email' ? '_blank' : undefined}
                rel={link.label !== 'Email' ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, filter: 'blur(8px)', y: 20 }}
                whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex items-center justify-between p-5 rounded-2xl glass-panel border border-white/[0.08] hover:border-white/[0.25] transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono-tag text-[11px] text-zinc-400 uppercase tracking-wider">
                      {link.label}
                    </div>
                    <div className="text-sm sm:text-base font-medium text-zinc-200 group-hover:text-white transition-colors">
                      {link.value}
                    </div>
                  </div>
                </div>

                <div className="p-2 rounded-full text-zinc-500 group-hover:text-white group-hover:translate-x-1 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Right Column: Direct Message Form (6 cols) */}
        <motion.div
          initial={{ opacity: 0, filter: 'blur(8px)', y: 20 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-6 glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08]"
        >
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono-tag text-blue-300 uppercase tracking-wider mb-5">
            <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
            <span>Direct Message Transmission</span>
          </div>

          {submitted ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-semibold text-white">Message Dispatched</h4>
              <p className="text-xs text-zinc-400 font-mono-tag max-w-sm">
                Thank you! Your transmission has been queued. I will get back to you shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormState({ name: '', email: '', message: '' });
                }}
                className="mt-4 text-xs font-mono-tag text-blue-400 hover:underline cursor-pointer"
              >
                Send another message &rarr;
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono-tag text-zinc-400 uppercase mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Satoshi Nakamoto"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-blue-500/50 transition-colors font-sans placeholder:text-zinc-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tag text-zinc-400 uppercase mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@organization.com"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-blue-500/50 transition-colors font-sans placeholder:text-zinc-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tag text-zinc-400 uppercase mb-1.5">
                  Message / Collaboration Inquiry
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your project, idea, or role..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-blue-500/50 transition-colors font-sans placeholder:text-zinc-600 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white text-black font-semibold text-xs font-mono-tag hover:bg-zinc-200 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <span>Transmitting...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Transmit Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
