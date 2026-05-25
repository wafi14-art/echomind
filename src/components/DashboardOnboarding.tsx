'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2, ScanLine, FileBarChart2, Plug,
  CheckCircle2, Circle, ChevronRight, Leaf, Brain
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { useOnboardingProgress, type OnboardingStepKey } from '@/lib/onboarding/progress';

interface OnboardingStep {
  id: number;
  key: OnboardingStepKey;
  icon: LucideIcon;
  title: string;
  description: string;
  cta: string;
  href: string;
}

const steps: OnboardingStep[] = [
  {
    id: 1,
    key: 'organization',
    icon: Building2,
    title: 'Complete Organization Setup',
    description: 'Configure your enterprise profile, set sustainability targets, and establish your baseline environmental footprint.',
    cta: 'Setup Organization',
    href: '/organization/setup',
  },
  {
    id: 2,
    key: 'scan',
    icon: ScanLine,
    title: 'Run Your First AI Scan',
    description: 'Upload a waste image and experience Gemini multi-modal environmental intelligence in action.',
    cta: 'Start Scanning',
    href: '/scanner',
  },
  {
    id: 3,
    key: 'report',
    icon: FileBarChart2,
    title: 'Generate Your First Report',
    description: 'Create an executive-ready sustainability impact report with AI-generated insights and KPI summaries.',
    cta: 'Generate Report',
    href: '/reports/new',
  },
  {
    id: 4,
    key: 'facility',
    icon: Plug,
    title: 'Connect a Facility',
    description: 'Link your physical facilities to track real-world waste streams and environmental performance in real-time.',
    cta: 'Connect Facility',
    href: '/facilities/connect',
  },
];

export default function DashboardOnboarding({ onSkip }: { onSkip: () => void }) {
  const { isComplete, completedSteps } = useOnboardingProgress();
  const firstIncompleteStep = steps.find(step => !isComplete(step.key))?.id ?? steps[0].id;
  const [selectedStep, setSelectedStep] = useState<number | null>(null);
  const activeStep = selectedStep ?? firstIncompleteStep;
  const completedCount = completedSteps.length;
  const progressPercent = (completedCount / steps.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      {/* AI Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        className="relative rounded-2xl sm:rounded-[2rem] overflow-hidden border border-accent/20 bg-gradient-to-br from-[#060d07]/90 via-[#0a0a0a]/80 to-[#060d07]/90 backdrop-blur-2xl p-5 sm:p-8"
      >
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/6 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-accent/4 blur-[80px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">
          {/* AI Icon */}
          <div className="shrink-0 w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Brain className="w-8 h-8 text-accent" />
            </motion.div>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-accent/10 border border-accent/20 text-[10px] uppercase font-bold text-accent tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                EcoMind AI
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight">
              Welcome to your Environmental Intelligence Platform
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">
              Your workspace is ready. EcoMind AI is standing by to analyze your waste streams, model your carbon footprint, and generate actionable sustainability intelligence. Complete the steps below to unlock the full power of your platform.
            </p>
          </div>

          <button
            onClick={onSkip}
            className="shrink-0 text-xs font-semibold text-zinc-500 hover:text-zinc-300 transition-colors underline underline-offset-4 self-start md:self-center"
          >
            Explore Dashboard
          </button>
        </div>

        {/* Progress Bar */}
        <div className="relative z-10 mt-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Setup Progress</p>
          <p className="text-xs font-bold text-accent">{completedCount}/{steps.length} completed</p>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-accent rounded-full"
            />
          </div>
        </div>
      </motion.div>

      {/* Onboarding Steps */}
      <div className="grid md:grid-cols-2 gap-4">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const isActive = step.id === activeStep;
          const isDone = isComplete(step.key);

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              onClick={() => setSelectedStep(step.id)}
              className={`relative rounded-2xl border p-4 sm:p-6 cursor-pointer transition-all duration-300 group overflow-hidden
                ${isActive
                  ? 'border-accent/30 bg-accent/5 shadow-[0_0_30px_rgba(0,255,128,0.06)]'
                  : 'border-white/8 bg-white/3 hover:border-white/15 hover:bg-white/5'
                }
              `}
            >
              {/* Step number */}
              <div className="absolute top-4 right-4 text-[11px] font-mono text-zinc-600">
                {String(step.id).padStart(2, '0')}
              </div>

              <div className="flex items-start gap-4">
                {/* Status icon */}
                <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center border transition-colors
                  ${isDone
                    ? 'bg-accent/20 border-accent/40'
                    : isActive
                    ? 'bg-accent/10 border-accent/20'
                    : 'bg-white/5 border-white/10'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                  ) : (
                    <Icon className={`w-5 h-5 ${isActive ? 'text-accent' : 'text-zinc-500'}`} />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className={`font-semibold text-sm mb-1.5 transition-colors
                    ${isDone ? 'text-zinc-400 line-through' : isActive ? 'text-white' : 'text-zinc-300'}`}
                  >
                    {step.title}
                  </h4>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                          {step.description}
                        </p>
                        <Link
                          href={step.href}
                          className="inline-flex items-center gap-2 text-xs font-bold text-black bg-accent px-4 py-2 rounded-lg hover:bg-accent-dark transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          {step.cta}
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {!isActive && (
                    <div className="flex items-center gap-1 text-[11px] text-zinc-600">
                      <Circle className="w-2.5 h-2.5" />
                      <span>Pending</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom sustainability message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="flex items-center gap-3 p-4 rounded-2xl border border-white/6 bg-white/2"
      >
        <Leaf className="w-4 h-4 text-accent shrink-0" />
        <p className="text-xs text-zinc-500">
          <span className="text-zinc-300 font-medium">Every completed step</span> brings your organization closer to measurable sustainability impact.
          EcoMind users reduce their environmental footprint by an average of{' '}
          <span className="text-accent font-semibold">34% in the first 90 days</span>.
        </p>
      </motion.div>
    </motion.div>
  );
}
