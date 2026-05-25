'use client';

import { motion } from 'framer-motion';
import { Cpu, Globe, LineChart, Recycle, ShieldCheck, Zap, ArrowUpRight, Sparkles } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';

const featureIcons = [Cpu, Globe, Zap, Recycle, LineChart, ShieldCheck];

export default function Features() {
  const springConfig = { type: "spring" as const, stiffness: 100, damping: 20 };
  const { t } = useLanguage();

  const features = t('features.items');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="features" className="py-16 md:py-32 px-4 sm:px-6 relative border-t border-white/5 bg-[#050505]/40">
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[400px] bg-accent/3 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[300px] bg-[#38bdf8]/2 blur-[140px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springConfig}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-zinc-300 uppercase">Core Capabilities</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...springConfig, delay: 0.05 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 tracking-tight text-white leading-tight"
          >
            Built for Enterprise <br className="hidden md:block" /> 
            <span className="text-glow text-accent">Sustainability Operations</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...springConfig, delay: 0.1 }}
            className="text-zinc-400 max-w-3xl mx-auto text-lg leading-relaxed font-light"
          >
            {t('features.subtitle')}
          </motion.p>
        </div>
        
        {/* Features Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feat: any, i: number) => {
            const Icon = featureIcons[i];
            const isBlueHighlight = i % 2 === 1;
            const hoverBorderColor = isBlueHighlight ? 'hover:border-[#38bdf8]/30' : 'hover:border-accent/30';
            const iconBgColor = isBlueHighlight ? 'bg-[#38bdf8]/10 border-[#38bdf8]/20' : 'bg-accent/10 border-accent/20';
            const iconColor = isBlueHighlight ? 'text-[#38bdf8]' : 'text-accent';
            const accentColorClass = isBlueHighlight ? 'text-[#38bdf8]' : 'text-accent';

            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className={`enterprise-card p-6 sm:p-8 rounded-2xl sm:rounded-[2rem] bg-white/3 hover:bg-white/8 transition-all border border-white/5 group relative overflow-hidden ${hoverBorderColor}`}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${isBlueHighlight ? 'from-[#38bdf8]/8' : 'from-accent/8'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Header with Icon and Arrow */}
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <motion.div 
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center shadow-lg ${iconBgColor}`}
                  >
                    <Icon className={`w-8 h-8 ${iconColor}`} />
                  </motion.div>
                  <ArrowUpRight className={`w-5 h-5 ${accentColorClass} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight relative group-hover:text-white/95 transition-colors">{feat.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed relative group-hover:text-zinc-300 transition-colors">
                  {feat.desc}
                </p>

                {/* Bottom accent line */}
                <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${isBlueHighlight ? 'from-[#38bdf8]' : 'from-accent'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
