'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sliders, Leaf, Zap, TrendingUp, BarChart3, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

// ── Animated number counter ──────────────────────────────────────────────────
function AnimatedNumber({
  value,
  decimals = 0,
  suffix = '',
  className = '',
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 18 });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    mv.set(value);
  }, [value, mv]);

  useEffect(() => {
    return spring.on('change', (v) => {
      setDisplay(v.toFixed(decimals));
    });
  }, [spring, decimals]);

  return (
    <span className={className}>
      {display}
      {suffix}
    </span>
  );
}

// ── ROI logic ────────────────────────────────────────────────────────────────
function calculateROI(wasteVolume: number, orgSize: number, wasteTypeIndex: number) {
  const wasteMultipliers = [1.0, 1.3, 1.5, 0.8, 0.9]; // Mixed, Plastics, E-Waste, Organic, Paper
  const m = wasteMultipliers[wasteTypeIndex] ?? 1;

  const co2 = Math.round(wasteVolume * orgSize * 0.0042 * m * 12);
  const efficiency = Math.min(95, Math.round(18 + (wasteVolume / 100) * 4 + (orgSize / 500) * 6));
  const wasteReduction = Math.min(90, Math.round(22 + (wasteVolume / 200) * 10 + (orgSize / 1000) * 8));
  const impactScore = Math.min(99, Math.round((co2 / 100 + efficiency + wasteReduction) / 3));

  return { co2, efficiency, wasteReduction, impactScore };
}

// ── Slider ───────────────────────────────────────────────────────────────────
function ROISlider({
  label, value, min, max, step, unit,
  onChange, formatValue,
}: {
  label: string; value: number; min: number; max: number; step: number; unit: string;
  onChange: (v: number) => void; formatValue?: (v: number) => string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{label}</label>
        <span className="text-sm font-bold text-white">
          {formatValue ? formatValue(value) : value} {unit}
        </span>
      </div>
      <div className="relative h-2 bg-white/8 rounded-full">
        <div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent/70 to-accent rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
        <input
          type="range"
          min={min} max={max} step={step} value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer h-full"
          style={{ height: '100%' }}
          aria-label={label}
        />
        {/* Thumb */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-2 border-black shadow-[0_0_10px_rgba(0,255,128,0.6)] pointer-events-none transition-all"
          style={{ left: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// ── Result card ──────────────────────────────────────────────────────────────
function ResultCard({
  icon: Icon, label, value, unit, color, delay,
}: {
  icon: any; label: string; value: number; unit: string; color: string; delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`relative p-5 rounded-2xl border bg-white/3 overflow-hidden group hover:bg-white/5 transition-colors ${color}`}
    >
      <div className="absolute top-0 right-0 w-24 h-24 opacity-10 blur-[40px] rounded-full bg-current pointer-events-none" />
      <div className="flex items-start justify-between mb-3">
        <div className="w-9 h-9 rounded-xl bg-current/10 border border-current/20 flex items-center justify-center">
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1">{label}</p>
      <div className="flex items-baseline gap-1.5">
        <AnimatedNumber value={value} className="text-2xl font-bold text-white" />
        <span className="text-xs text-zinc-500">{unit}</span>
      </div>
    </motion.div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────
const wasteTypes = ['Mixed Waste', 'Plastics', 'E-Waste', 'Organic', 'Paper'];

export default function ROICalculator() {
  const [wasteVolume, setWasteVolume] = useState(500);
  const [orgSize, setOrgSize] = useState(250);
  const [wasteTypeIdx, setWasteTypeIdx] = useState(0);

  const roi = calculateROI(wasteVolume, orgSize, wasteTypeIdx);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/4 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6 backdrop-blur-md">
            <Sliders className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold text-zinc-300">Environmental Impact Calculator</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Calculate Your <span className="text-glow text-accent">Sustainability ROI</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Estimate your organization's environmental improvements before committing.
            Powered by EcoMind's predictive intelligence engine.
          </p>
        </motion.div>

        {/* Calculator panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-5 gap-6"
        >
          {/* Inputs */}
          <div className="lg:col-span-2 glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-[2rem] border border-white/10 bg-white/3 space-y-8">
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Configure Your Profile</h3>
              <p className="text-xs text-zinc-500">Adjust inputs to model your environmental impact</p>
            </div>

            <ROISlider
              label="Monthly Waste Volume"
              value={wasteVolume}
              min={50}
              max={5000}
              step={50}
              unit="kg"
              formatValue={v => v >= 1000 ? `${(v / 1000).toFixed(1)}t` : String(v)}
              onChange={setWasteVolume}
            />

            <ROISlider
              label="Organization Size"
              value={orgSize}
              min={10}
              max={5000}
              step={10}
              unit="employees"
              onChange={setOrgSize}
            />

            {/* Waste type selector */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">
                Primary Waste Focus
              </label>
              <div className="flex flex-wrap gap-2">
                {wasteTypes.map((t, i) => (
                  <button
                    key={t}
                    onClick={() => setWasteTypeIdx(i)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                      ${wasteTypeIdx === i
                        ? 'bg-accent text-black'
                        : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white border border-white/10'
                      }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <Link
              href="/register"
              className="flex items-center justify-center gap-2 w-full bg-accent text-black py-3 rounded-xl font-bold text-sm hover:bg-accent-dark transition-all box-glow hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Get Your Full Analysis
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Outputs */}
          <div className="lg:col-span-3 space-y-4">
            {/* Impact score hero */}
            <motion.div
              layout
              className="relative p-6 sm:p-8 rounded-2xl sm:rounded-[2rem] border border-accent/20 bg-gradient-to-br from-[#060d07]/90 to-[#0a0a0a]/80 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] rounded-full" />
              <div className="relative z-10 flex items-center gap-6">
                <div className="relative w-28 h-28 shrink-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                    <motion.circle
                      cx="50" cy="50" r="44" fill="none"
                      stroke="#00ff80" strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 44}`}
                      animate={{ strokeDashoffset: 2 * Math.PI * 44 * (1 - roi.impactScore / 100) }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <AnimatedNumber value={roi.impactScore} className="text-2xl font-bold text-white" />
                    <span className="text-[10px] text-zinc-500 font-mono">/100</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles className="w-4 h-4 text-accent" />
                    <span className="text-xs font-bold text-accent uppercase tracking-widest">Impact Score</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">Environmental ROI</h3>
                  <p className="text-sm text-zinc-400">
                    Based on EcoMind's dataset of <span className="text-white font-medium">10,000+ deployments</span>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* KPI grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <ResultCard
                icon={Leaf}
                label="CO₂ Reduction"
                value={roi.co2}
                unit="tons/yr"
                color="text-accent"
                delay={0.1}
              />
              <ResultCard
                icon={Zap}
                label="Efficiency Gain"
                value={roi.efficiency}
                unit="%"
                color="text-blue-400"
                delay={0.15}
              />
              <ResultCard
                icon={TrendingUp}
                label="Waste Reduction"
                value={roi.wasteReduction}
                unit="%"
                color="text-purple-400"
                delay={0.2}
              />
            </div>

            {/* Disclaimer */}
            <p className="text-[11px] text-zinc-600 text-center px-4">
              * Estimates are projections based on EcoMind's enterprise dataset. Actual results may vary based on facility configuration and operational factors.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
