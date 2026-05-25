'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Leaf } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import Link from 'next/link';

export default function CTA() {
  const { t } = useLanguage();

  return (
    <section className="py-12 md:py-24 px-4 sm:px-6 relative overflow-hidden border-t border-white/5">
      {/* Background neon elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,255,128,0.03),transparent_40%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.03),transparent_40%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto glass-panel p-6 sm:p-12 md:p-20 rounded-2xl sm:rounded-[3rem] bg-[#050505]/80 border border-white/5 shadow-2xl relative overflow-hidden flex flex-col items-center text-center">
        {/* Border glow */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#38bdf8]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-6 backdrop-blur-md">
            <Leaf className="w-3.5 h-3.5 text-accent animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-zinc-300 uppercase font-mono">Deploy EcoMind</span>
          </div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white tracking-tight leading-tight"
          >
            {t('cta.title')}
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-zinc-400 mb-10 leading-relaxed max-w-2xl mx-auto"
          >
            {t('cta.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link href="/get-started" passHref className="w-full sm:w-auto">
              <motion.div 
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-zinc-200 transition-all cursor-pointer box-glow-light"
              >
                {t('cta.button')}
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
