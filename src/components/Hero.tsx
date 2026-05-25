'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Target, Zap } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import Link from 'next/link';

export default function Hero() {
  const springConfig = { type: "spring" as const, stiffness: 100, damping: 20 };
  const { t } = useLanguage();

  return (
    <section className="relative pt-24 md:pt-32 pb-16 md:pb-32 overflow-hidden flex flex-col items-center text-center">
      {/* Cinematic Ambient Background (Dual Accent Glow) */}
      <div className="absolute top-[5%] left-[-25%] w-[70%] h-[50%] bg-accent/6 blur-[200px] rounded-full pointer-events-none" />
      <div className="absolute top-[20%] right-[-15%] w-[60%] h-[45%] bg-[#38bdf8]/4 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[200px] bg-gradient-to-t from-black to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Leadership Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig, delay: 0.05 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-white/10 bg-white/5 mb-4 backdrop-blur-md hover:border-accent/20 hover:bg-white/8 transition-all duration-300">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-accent animate-pulse" />
              <span className="text-xs font-semibold tracking-wide text-zinc-300">
                {t('hero.badge')}
              </span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
          </div>
        </motion.div>
        
        {/* Main Headline: Enterprise-Focused */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig, delay: 0.1 }}
          className="mb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tighter mb-6 leading-[0.95] text-white">
            Enterprise-Grade
            <br className="hidden md:block" />
            <span className="text-glow text-accent">Waste Intelligence</span>
          </h1>
        </motion.div>

        {/* Subheadline: Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig, delay: 0.15 }}
          className="mb-12"
        >
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-zinc-400 max-w-4xl mx-auto leading-relaxed font-light">
            AI-powered computer vision meets deterministic taxonomy. Scale your sustainability operations with confidence — 
            <span className="text-white font-semibold"> compliance guaranteed</span>.
          </p>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 md:gap-6 mb-16 px-4"
        >
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <Target className="w-4 h-4 text-accent" />
            <span>98%+ Classification Accuracy</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <Zap className="w-4 h-4 text-[#38bdf8]" />
            <span>Real-time Processing</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>ISO 14001 Compliant</span>
          </div>
        </motion.div>

        {/* Primary CTA Group */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig, delay: 0.25 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-5 mb-12"
        >
          <Link href="/get-started" className="w-full sm:w-auto">
            <button className="flex items-center justify-center gap-2 bg-accent text-black px-10 py-4 rounded-xl font-bold text-lg hover:bg-accent-dark transition-all box-glow hover:-translate-y-1 w-full sm:w-auto shadow-lg">
              {t('hero.ctaPrimary')}
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
          <a href="/scanner" className="flex items-center justify-center px-10 py-4 rounded-xl font-bold text-lg text-white border border-white/10 bg-white/5 hover:bg-white/10 hover:border-[#38bdf8]/30 transition-all hover:-translate-y-1 w-full sm:w-auto backdrop-blur-md">
            {t('hero.ctaSecondary')}
          </a>
        </motion.div>

        {/* Secondary Trust Element */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...springConfig, delay: 0.3 }}
          className="text-xs text-zinc-500 tracking-wide"
        >
          30-day free trial • No credit card required • Enterprise support included
        </motion.div>
      </div>
    </section>
  );
}
