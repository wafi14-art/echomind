'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, ArrowRight, Zap, RefreshCw, AlertTriangle,
  Brain, Target, Activity, TrendingUp, CheckCircle2
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { useScanHistory } from '@/lib/hooks/useScanHistory';

type InsightSeverity = 'critical' | 'warning' | 'positive' | 'milestone' | 'prediction';

interface Insight {
  id: number;
  severity: InsightSeverity;
  icon: any;
  time: string;
  title: string;
  message: string;
  confidence: number;
  isNew?: boolean;
}

const SEVERITY_CONFIG: Record<InsightSeverity, { bg: string; border: string; text: string; badge: string }> = {
  positive:   { bg: 'bg-accent/8',     border: 'border-accent/20',     text: 'text-accent',     badge: 'bg-accent/15 text-accent' },
  warning:    { bg: 'bg-yellow-500/8', border: 'border-yellow-500/20', text: 'text-yellow-400', badge: 'bg-yellow-500/15 text-yellow-400' },
  critical:   { bg: 'bg-red-500/8',    border: 'border-red-500/20',    text: 'text-red-400',    badge: 'bg-red-500/15 text-red-400' },
  milestone:  { bg: 'bg-blue-500/8',   border: 'border-blue-500/20',   text: 'text-blue-400',  badge: 'bg-blue-500/15 text-blue-400' },
  prediction: { bg: 'bg-purple-500/8', border: 'border-purple-500/20', text: 'text-purple-400', badge: 'bg-purple-500/15 text-purple-400' },
};

const SEVERITY_LABELS: Record<InsightSeverity, string> = {
  positive: 'Positive', warning: 'Warning', critical: 'Critical',
  milestone: 'Milestone', prediction: 'Prediction',
};

// Static base insights always shown
const BASE_INSIGHTS: Insight[] = [
  {
    id: 10,
    severity: 'prediction',
    icon: Brain,
    time: '1 hr ago',
    title: 'Plastic Waste Forecast',
    message: 'Predictive model indicates plastic waste volume may exceed sustainability targets by 8% next month based on current trends.',
    confidence: 84,
  },
  {
    id: 11,
    severity: 'milestone',
    icon: Zap,
    time: '3 hr ago',
    title: 'Energy Milestone Reached',
    message: 'Monthly energy savings now equivalent to powering a standard EV for 5,000 miles. Net-zero trajectory is on track.',
    confidence: 99,
  },
  {
    id: 12,
    severity: 'critical',
    icon: Target,
    time: '6 hr ago',
    title: 'Facility B Inefficiency Alert',
    message: 'Recycling inefficiency at Facility B has increased 14% over 3 weeks. Root cause analysis recommended.',
    confidence: 88,
  },
];

export default function DashboardAIInsights() {
  const { t } = useLanguage();
  const { scans, metrics, loading } = useScanHistory(50);
  const [visibleCount, setVisibleCount] = useState(3);
  const [liveIndicator, setLiveIndicator] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setLiveIndicator(p => !p), 1800);
    return () => clearInterval(interval);
  }, []);

  // Build dynamic insights from real scan data
  const dynamicInsights = useMemo<Insight[]>(() => {
    const insights: Insight[] = [];
    let id = 1;

    if (scans.length > 0) {
      const latest = scans[0];
      const avgRecyclability = metrics.recyclingEfficiency;

      // Latest scan insight
      if (latest.recyclability >= 70) {
        insights.push({
          id: id++,
          severity: 'positive',
          icon: RefreshCw,
          time: 'Just now',
          title: `High Recyclability Detected`,
          message: `Latest scan: ${latest.name} scored ${latest.recyclability}% recyclability — well above the enterprise average of 65%.`,
          confidence: latest.confidenceScore ?? 94,
          isNew: true,
        });
      } else if (latest.recyclability < 40) {
        insights.push({
          id: id++,
          severity: 'warning',
          icon: AlertTriangle,
          time: 'Just now',
          title: `Low Recyclability Alert`,
          message: `${latest.name} scored only ${latest.recyclability}% recyclability. Review disposal protocol and consider supplier alternatives.`,
          confidence: latest.confidenceScore ?? 89,
          isNew: true,
        });
      }

      // Danger alert
      if (['High', 'Critical', 'Extreme'].includes(latest.danger)) {
        insights.push({
          id: id++,
          severity: 'critical',
          icon: AlertTriangle,
          time: '2 min ago',
          title: `Hazardous Material Detected`,
          message: `${latest.name} classified as danger level: ${latest.danger}. Ensure proper handling procedures and certified disposal channels are engaged.`,
          confidence: 96,
          isNew: true,
        });
      }

      // Milestone: 5+ scans
      if (scans.length >= 5) {
        insights.push({
          id: id++,
          severity: 'milestone',
          icon: CheckCircle2,
          time: '1 hr ago',
          title: `${scans.length} Scans Completed`,
          message: `Your team has completed ${scans.length} AI scans, saving an estimated ${metrics.co2ReductionKg.toFixed(1)} kg of CO₂ equivalent. Recycling efficiency: ${avgRecyclability}%.`,
          confidence: 99,
        });
      }

      // Efficiency insight
      if (avgRecyclability >= 75) {
        insights.push({
          id: id++,
          severity: 'positive',
          icon: TrendingUp,
          time: '2 hr ago',
          title: 'Recycling Efficiency Above Target',
          message: `Current recycling efficiency is ${avgRecyclability}% — exceeding the 70% organizational target. Continue current waste management protocols.`,
          confidence: 93,
        });
      } else if (avgRecyclability < 50 && scans.length >= 3) {
        insights.push({
          id: id++,
          severity: 'warning',
          icon: AlertTriangle,
          time: '2 hr ago',
          title: 'Efficiency Below Target',
          message: `Recycling efficiency at ${avgRecyclability}% is below the 70% target. Review your waste sorting protocols and consider additional AI scanning coverage.`,
          confidence: 88,
        });
      }
    }

    // Merge with static base insights, dynamic ones first
    return [...insights, ...BASE_INSIGHTS].slice(0, 8);
  }, [scans, metrics]);

  const shown = dynamicInsights.slice(0, visibleCount);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="glass-panel p-4 sm:p-6 bg-white/5 border border-white/10 rounded-2xl sm:rounded-[2rem] h-full flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-1">
            <Sparkles className="w-5 h-5 text-accent" />
            {t('dashboard.aiInsights.title')}
          </h3>
          <div className="flex items-center gap-2">
            <Activity className="w-3 h-3 text-zinc-500" />
            <p className="text-xs text-zinc-500">{t('dashboard.aiInsights.subtitle')}</p>
            <span className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-accent/10 border border-accent/20">
              <motion.span
                animate={{ opacity: liveIndicator ? 1 : 0.3 }}
                transition={{ duration: 0.4 }}
                className="w-1.5 h-1.5 rounded-full bg-accent"
              />
              <span className="text-[9px] font-bold uppercase tracking-widest text-accent">Live</span>
            </span>
          </div>
        </div>
        {visibleCount < dynamicInsights.length ? (
          <button
            onClick={() => setVisibleCount(dynamicInsights.length)}
            className="text-xs font-semibold text-accent hover:text-white transition-colors flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            {t('dashboard.aiInsights.viewAll')} <ArrowRight className="w-3 h-3" />
          </button>
        ) : (
          <button
            onClick={() => setVisibleCount(3)}
            className="text-xs font-semibold text-zinc-500 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded"
          >
            Collapse
          </button>
        )}
      </div>

      {/* Feed */}
      <div className="flex-1 space-y-3 overflow-hidden">
        <AnimatePresence initial={false}>
          {shown.map((insight, i) => {
            const cfg = SEVERITY_CONFIG[insight.severity];
            const Icon = insight.icon;

            return (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, x: -20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className={`relative rounded-xl sm:rounded-2xl border p-3.5 sm:p-4 group cursor-default overflow-hidden ${cfg.bg} ${cfg.border} hover:brightness-110 transition-all`}
              >
                <div className={`absolute top-0 right-0 w-20 h-20 blur-[40px] opacity-20 rounded-full ${cfg.text.replace('text-', 'bg-')} pointer-events-none`} />

                <div className="flex gap-3 items-start">
                  <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border ${cfg.bg} ${cfg.border} ${cfg.text}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h4 className={`text-sm font-semibold text-white leading-tight`}>
                        {insight.title}
                      </h4>
                      {insight.isNew && (
                        <span className="px-1.5 py-0.5 rounded-full bg-accent/20 text-accent text-[9px] font-bold uppercase tracking-widest">
                          New
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-zinc-400 leading-relaxed mb-2">
                      {insight.message}
                    </p>

                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${cfg.badge}`}>
                        {SEVERITY_LABELS[insight.severity]}
                      </span>
                      <div className="flex items-center gap-1">
                        <div className="h-1 w-12 bg-white/8 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${cfg.text.replace('text-', 'bg-')}`}
                            style={{ width: `${insight.confidence}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-zinc-600 font-mono">{insight.confidence}%</span>
                      </div>
                      <span className="text-[10px] text-zinc-600 font-mono ml-auto">{insight.time}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
