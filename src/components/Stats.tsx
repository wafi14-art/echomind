'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { TrendingUp, Globe, Zap } from 'lucide-react';

export default function Stats() {
  const springConfig = { type: "spring" as const, stiffness: 100, damping: 20 };
  const { t } = useLanguage();

  const stats = [
    { value: '2M+', label: t('stats.stat1Title'), icon: Globe, color: 'text-accent', accentColor: 'from-accent/20' },
    { value: '500MW', label: t('stats.stat2Title'), icon: Zap, color: 'text-[#38bdf8]', accentColor: 'from-[#38bdf8]/20' },
    { value: '$1.4B', label: t('stats.stat3Title'), icon: TrendingUp, color: 'text-yellow-400', accentColor: 'from-yellow-400/20' }
  ];

  return (
    <section id="stats" className="py-16 md:py-32 px-4 sm:px-6 relative overflow-hidden border-t border-white/5 bg-[#050505]/40">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/4 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[350px] bg-[#38bdf8]/3 blur-[160px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springConfig}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 tracking-tight text-white leading-tight"
          >
            <span className="text-glow text-accent">Real Impact</span> at <br className="hidden md:block" /> Enterprise Scale
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...springConfig, delay: 0.1 }}
            className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed font-light"
          >
            {t('stats.subtitle')}
          </motion.p>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ ...springConfig, delay: 0.1 + (i * 0.1) }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative"
              >
                <div className="glass-panel-premium p-6 sm:p-10 rounded-2xl sm:rounded-[2.5rem] bg-white/5 border border-white/5 hover:border-white/10 transition-all relative overflow-hidden h-full flex flex-col items-center text-center">
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.accentColor} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className={`w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-white/20 transition-all duration-300 relative z-10`}
                  >
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </motion.div>

                  {/* Value */}
                  <div className="relative z-10">
                    <motion.h3 
                      className={`text-5xl md:text-6xl font-black ${stat.color} mb-3 font-mono group-hover:scale-110 transition-transform duration-300 origin-center`}
                      animate={{ y: [0, -2, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {stat.value}
                    </motion.h3>
                  </div>

                  {/* Label */}
                  <p className="text-sm md:text-base font-semibold text-zinc-400 tracking-wide uppercase relative z-10 group-hover:text-zinc-300 transition-colors">
                    {stat.label}
                  </p>

                  {/* Bottom accent bar */}
                  <motion.div
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-1 bg-gradient-to-r ${stat.accentColor.replace('from', 'via')} to-transparent w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-zinc-500 text-sm mb-6">EcoMind helps enterprises achieve their sustainability goals</p>
        </motion.div>
      </div>
    </section>
  );
}
