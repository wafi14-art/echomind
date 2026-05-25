'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { ArrowRight, Leaf, Shield, LineChart, Zap, Target, Activity, Building, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState, useEffect } from 'react';

export default function GetStarted() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const journeySteps = [
    {
      icon: Building,
      title: t('getStarted.step1Title'),
      desc: t('getStarted.step1Desc')
    },
    {
      icon: Zap,
      title: t('getStarted.step2Title'),
      desc: t('getStarted.step2Desc')
    },
    {
      icon: Activity,
      title: t('getStarted.step3Title'),
      desc: t('getStarted.step3Desc')
    },
    {
      icon: Target,
      title: t('getStarted.step4Title'),
      desc: t('getStarted.step4Desc')
    }
  ];

  const reasons = [
    {
      icon: Leaf,
      title: t('getStarted.reason1Title'),
      desc: t('getStarted.reason1Desc')
    },
    {
      icon: LineChart,
      title: t('getStarted.reason2Title'),
      desc: t('getStarted.reason2Desc')
    },
    {
      icon: Shield,
      title: t('getStarted.reason3Title'),
      desc: t('getStarted.reason3Desc')
    }
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white selection:bg-emerald-500/30 overflow-hidden pt-24">
      {/* Cinematic Background */}
      <motion.div 
        style={{ y: backgroundY }}
        className="fixed inset-0 z-0 pointer-events-none opacity-50"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] mix-blend-screen" />
      </motion.div>

      {/* Floating Particles */}
      {mounted && (
        <div className="fixed inset-0 z-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-emerald-400/40 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                y: [null, Math.random() * -500],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col items-center justify-center text-center py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8"
          >
            <span className="px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-medium tracking-wide uppercase shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              AI-Powered Onboarding
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          >
            {t('getStarted.heroTitle1')} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              {t('getStarted.heroTitle2')}
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-zinc-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            {t('getStarted.heroSubtitle')}
          </motion.p>
        </section>

        {/* What is EcoMind */}
        <section className="py-24">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-3xl p-10 md:p-16 text-center shadow-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{t('getStarted.whatIsTitle')}</h2>
            <p className="text-xl text-zinc-400 max-w-4xl mx-auto leading-relaxed">
              {t('getStarted.whatIsDesc')}
            </p>
          </motion.div>
        </section>

        {/* Interactive Journey */}
        <section className="py-24 relative">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold"
            >
              {t('getStarted.journeyTitle')}
            </motion.h2>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-zinc-800 -translate-y-1/2 hidden md:block z-0" />
            <motion.div 
              className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 -translate-y-1/2 hidden md:block z-0"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {journeySteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-zinc-900/80 backdrop-blur-md border border-white/10 p-8 rounded-2xl flex flex-col items-center text-center hover:border-emerald-500/50 transition-colors group"
                >
                  <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center border border-white/10 mb-6 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300">
                    <step.icon className="w-8 h-8 text-emerald-400" />
                  </div>
                  <div className="text-emerald-500 font-bold mb-2">Step {index + 1}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-zinc-400 text-sm">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Organizations Choose EcoMind */}
        <section className="py-24">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold"
            >
              {t('getStarted.whyChooseTitle')}
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-zinc-900 to-black border border-white/5 p-8 rounded-2xl hover:border-white/20 transition-all duration-300"
              >
                <reason.icon className="w-10 h-10 text-cyan-400 mb-6" />
                <h3 className="text-2xl font-bold mb-4">{reason.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{reason.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Premium CTA System */}
        <section className="py-32 border-t border-white/5 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.05),transparent_70%)] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold mb-12"
            >
              {t('getStarted.ctaTitle')}
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <Link href="/scanner" passHref>
                <motion.div
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(16,185,129,0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-8 py-4 bg-emerald-500 text-black font-bold rounded-xl flex items-center justify-center gap-3 cursor-pointer transition-colors hover:bg-emerald-400"
                >
                  <Zap className="w-5 h-5" />
                  {t('getStarted.ctaTryDemo')}
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </section>

      </div>
    </div>
  );
}
