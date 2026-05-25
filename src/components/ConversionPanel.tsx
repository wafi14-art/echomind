'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Sparkles, TrendingUp, FileBarChart2, Leaf, BarChart3 } from 'lucide-react';
import Link from 'next/link';

interface ConversionPanelProps {
  onContinueExploring: () => void;
}

const benefits = [
  { icon: Leaf,          text: 'Save AI scan history & results' },
  { icon: TrendingUp,    text: 'Monitor CO₂ reduction over time' },
  { icon: FileBarChart2, text: 'Generate executive sustainability reports' },
  { icon: BarChart3,     text: 'Unlock enterprise analytics & insights' },
];

export default function ConversionPanel({ onContinueExploring }: ConversionPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      className="relative mt-8 rounded-2xl sm:rounded-[2rem] overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent/5 pointer-events-none" />
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-accent/8 blur-[80px] rounded-full pointer-events-none" />

      {/* Glass panel */}
      <div className="relative border border-accent/20 bg-[#060d07]/80 backdrop-blur-2xl p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-[2rem]">
        {/* Header badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/10 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-accent">
            Free Forever · No Credit Card Required
          </span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
          {/* Left column — messaging */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55 }}
              className="text-2xl md:text-3xl font-bold text-white leading-tight mb-3"
            >
              Your Sustainability Journey{' '}
              <span className="text-glow text-accent">Starts Here</span>
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65 }}
              className="text-zinc-400 text-sm leading-relaxed mb-7"
            >
              Save your insights and track your environmental impact over time.
              Join thousands of organizations building a more sustainable future with EcoMind AI.
            </motion.p>

            {/* Benefit list */}
            <ul className="space-y-3">
              {benefits.map((benefit, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.08 }}
                  className="flex items-center gap-3 group"
                >
                  <div className="shrink-0 w-6 h-6 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                  </div>
                  <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">
                    {benefit.text}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Right column — CTAs */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.75 }}
            className="flex flex-col gap-4"
          >
            {/* Trust signal */}
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/3 border border-white/8 mb-2">
              <div className="w-8 h-8 rounded-xl bg-accent/15 flex items-center justify-center shrink-0">
                <Leaf className="w-4 h-4 text-accent" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Join 12,000+ Organizations</p>
                <p className="text-[11px] text-zinc-500 mt-0.5">Already reducing their environmental footprint</p>
              </div>
            </div>

            {/* Primary CTA */}
            <Link
              href="/register"
              className="group flex items-center justify-center gap-3 bg-accent text-black px-6 py-4 rounded-2xl font-bold text-base hover:bg-accent-dark transition-all duration-300 box-glow hover:scale-[1.02] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Create Free Account
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            {/* Secondary CTA */}
            <button
              onClick={onContinueExploring}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm text-zinc-300 border border-white/10 bg-white/3 hover:bg-white/8 hover:text-white hover:border-white/20 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            >
              Continue Exploring
            </button>

            <p className="text-center text-[11px] text-zinc-600">
              No setup fees. Cancel anytime. GDPR compliant.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
