'use client';

import { motion } from 'framer-motion';
import { Target, Trash2, Leaf, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { useScanHistory } from '@/lib/hooks/useScanHistory';
import { SkeletonCard } from '@/components/SkeletonCard';

// Animated counter
function AnimatedValue({ target, decimals = 0 }: { target: number; decimals?: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    const duration = 1200;
    const from = 0;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      setDisplay(parseFloat((from + (target - from) * eased).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    };

    const frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, decimals]);

  return <>{display}</>;
}

export default function DashboardMetrics() {
  const [mounted, setMounted] = useState(false);
  const { t } = useLanguage();
  const { metrics, loading, isEmpty } = useScanHistory(200);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // While Firestore loads, show skeletons
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  // Use live metrics; fall back to impressive demo values when no scans yet
  const live = {
    score: isEmpty ? 94 : metrics.sustainabilityScore,
    analyzed: isEmpty ? 1248 : metrics.totalScans,
    co2: isEmpty ? 342 : metrics.co2ReductionKg,
    efficiency: isEmpty ? 88 : metrics.recyclingEfficiency,
  };

  const metricsList = [
    {
      id: 1,
      title: t('dashboard.metrics.score'),
      value: live.score,
      unit: '/100',
      change: isEmpty ? '+2.4%' : metrics.sustainabilityScore > 70 ? '+' + Math.abs(Math.round(metrics.sustainabilityScore - 70)) + ' pts' : 'New',
      trend: 'up',
      icon: Target,
      color: 'text-accent',
      decimals: 0,
    },
    {
      id: 2,
      title: t('dashboard.metrics.analyzed'),
      value: live.analyzed,
      unit: isEmpty ? '' : ' scans',
      change: isEmpty ? '+14%' : `${metrics.totalScans} total`,
      trend: 'up',
      icon: Trash2,
      color: 'text-white',
      decimals: 0,
    },
    {
      id: 3,
      title: t('dashboard.metrics.co2'),
      value: live.co2,
      unit: ' kg',
      change: isEmpty ? '+8.1%' : metrics.co2ReductionKg > 0 ? `${metrics.co2ReductionKg.toFixed(1)} kg saved` : 'Getting started',
      trend: 'up',
      icon: Leaf,
      color: 'text-accent',
      decimals: 1,
    },
    {
      id: 4,
      title: t('dashboard.metrics.efficiency'),
      value: live.efficiency,
      unit: '%',
      change: isEmpty ? '-1.2%' : metrics.recyclingEfficiency >= 60 ? 'On track' : 'Needs focus',
      trend: metrics.recyclingEfficiency >= 60 ? 'up' : 'down',
      icon: TrendingUp,
      color: 'text-white',
      decimals: 0,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 md:mb-8">
      {metricsList.map((metric, i) => (
        <motion.div
          key={metric.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="glass-panel p-4 sm:p-6 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-[50px] rounded-full group-hover:bg-accent/10 transition-colors pointer-events-none" />

          <div className="flex justify-between items-start mb-4">
            <div className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center ${metric.color}`}>
              <metric.icon className="w-5 h-5" />
            </div>
            <div className={`text-xs font-semibold px-2 py-1 rounded-md ${metric.trend === 'up' ? 'text-accent bg-accent/10' : 'text-red-400 bg-red-400/10'}`}>
              {metric.change}
            </div>
          </div>

          <div>
            <p className="text-sm text-zinc-400 font-medium mb-1">{metric.title}</p>
            <div className="flex items-baseline gap-1">
              <h3 className={`text-3xl font-bold ${metric.id === 1 || metric.id === 3 ? 'text-glow text-white' : 'text-white'}`}>
                <AnimatedValue target={metric.value} decimals={metric.decimals} />
              </h3>
              <span className="text-sm font-medium text-zinc-500">{metric.unit}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
