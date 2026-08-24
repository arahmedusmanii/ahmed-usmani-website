import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Sparkles, Mail, Lock } from 'lucide-react';
import { soundManager } from '../utils/sound';

export const MasterclassSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    soundManager.playClick();
    setSubmitted(true);
  };

  return (
    <section id="masterclass" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#0e1015] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-[#14161f] border border-white/15 p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl"
        >
          {/* Subtle Ambient Background Gradient */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#bfa37c]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-80 h-80 bg-[#bfa37c]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6 max-w-2xl">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#181a24] border border-[#bfa37c]/30 text-[11px] font-sans font-bold text-[#bfa37c] uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>UPCOMING RELEASE · Q3 2025</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-5xl font-sans font-extrabold text-white tracking-tight leading-[1.05]">
              AI ARCHITECTURE MASTERCLASS <br />
              <span className="font-serif italic font-normal text-[#d6be9c] tracking-normal inline-block">
                COMING SOON.
              </span>
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#c4c6cf] font-normal leading-relaxed">
              A practical, step-by-step masterclass on using generative AI in architectural concept design, visualization and client presentation.
            </p>

            {/* Waitlist Form */}
            <div className="pt-2">
              {submitted ? (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-sm text-emerald-300 font-sans">
                  <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>You are on the priority waitlist! We will notify you with early-bird registration.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch gap-3">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-[#9a9da8] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#0e1015] border border-white/15 text-sm text-white placeholder-[#9a9da8] focus:outline-none focus:border-[#bfa37c] transition-colors font-sans"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3.5 rounded-xl bg-[#bfa37c] text-[#0e1015] font-sans font-bold text-xs uppercase tracking-[0.14em] hover:bg-[#d6be9c] active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#bfa37c]/20 shrink-0"
                  >
                    <span>JOIN WAITLIST</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            <div className="flex items-center gap-6 pt-2 text-[11px] font-sans text-[#9a9da8]">
              <span>Limited to 100 Studio Cohort Members</span>
              <span>·</span>
              <span>Direct Mentorship with Ar. Ahmed</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
