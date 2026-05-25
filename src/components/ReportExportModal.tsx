'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Download, FileText, Table2, Leaf, Target,
  Trash2, TrendingUp, Sparkles, CheckCircle2, AlertTriangle, Brain
} from 'lucide-react';
import { useScanHistory } from '@/lib/hooks/useScanHistory';

interface ReportExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const kpis = [
  { label: 'Sustainability Score', value: '94', unit: '/100', icon: Target, color: 'text-accent' },
  { label: 'Waste Analyzed', value: '1,248', unit: 'items', icon: Trash2, color: 'text-white' },
  { label: 'CO₂ Reduction', value: '342', unit: 'kg', icon: Leaf, color: 'text-accent' },
  { label: 'Recycling Efficiency', value: '88', unit: '%', icon: TrendingUp, color: 'text-blue-400' },
];

const aiHighlights = [
  {
    type: 'positive',
    text: 'Plastic sorting accuracy improved by 12% this week, exceeding the quarterly sustainability target.',
  },
  {
    type: 'warning',
    text: 'Organic waste contamination risk detected in Batch #402. Recommend immediate process review.',
  },
  {
    type: 'milestone',
    text: 'Monthly energy savings equivalent to powering a standard EV for 5,000 miles achieved.',
  },
];

const recommendations = [
  'Expand AI scanning coverage to Facility B and C to capture full waste stream data.',
  'Implement automated contamination alerts to reduce organic waste degradation by 20%.',
  'Initiate supplier engagement program targeting Scope 3 emissions reduction by Q3.',
  'Schedule quarterly ESG compliance audit using EcoMind automated reporting suite.',
];

export default function ReportExportModal({ isOpen, onClose }: ReportExportModalProps) {
  const { scans, metrics, isEmpty } = useScanHistory(200);
  const now = new Date();
  const reportDate = now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const period = `${now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;
  const liveKpis = isEmpty
    ? kpis
    : [
        { label: 'Sustainability Score', value: String(metrics.sustainabilityScore), unit: '/100', icon: Target, color: 'text-accent' },
        { label: 'Waste Analyzed', value: String(metrics.totalScans), unit: 'scans', icon: Trash2, color: 'text-white' },
        { label: 'CO2 Reduction', value: metrics.co2ReductionKg.toFixed(1), unit: 'kg', icon: Leaf, color: 'text-accent' },
        { label: 'Recycling Efficiency', value: String(metrics.recyclingEfficiency), unit: '%', icon: TrendingUp, color: 'text-blue-400' },
      ];
  const recentScans = scans.slice(0, 8);
  const lowRecyclability = scans.filter(scan => scan.recyclability < 40).length;
  const hazardousScans = scans.filter(scan => ['High', 'Critical', 'Extreme'].includes(scan.danger)).length;
  const liveHighlights = isEmpty
    ? aiHighlights
    : [
        {
          type: metrics.recyclingEfficiency >= 60 ? 'positive' : 'warning',
          text: `Current recycling efficiency is ${metrics.recyclingEfficiency}% across ${metrics.totalScans} recorded scans.`,
        },
        {
          type: hazardousScans > 0 ? 'warning' : 'positive',
          text: hazardousScans > 0
            ? `${hazardousScans} high-risk material records require tighter handling review.`
            : 'No high-risk materials were detected in the current scan history.',
        },
        {
          type: 'milestone',
          text: `Estimated CO2 reduction captured from AI guidance: ${metrics.co2ReductionKg.toFixed(1)} kg.`,
        },
      ];
  const liveRecommendations = isEmpty
    ? recommendations
    : [
        metrics.recyclingEfficiency < 60
          ? 'Prioritize retraining teams on low-recyclability materials and review supplier packaging alternatives.'
          : 'Keep current sorting protocols active and expand scan coverage to additional waste streams.',
        lowRecyclability > 0
          ? `Review ${lowRecyclability} low-recyclability records for supplier substitution or special disposal workflows.`
          : 'Maintain weekly scan audits to preserve the current recyclability baseline.',
        hazardousScans > 0
          ? 'Route high-risk items through certified disposal partners and document chain-of-custody procedures.'
          : 'Continue monitoring hazardous categories so exceptions are caught before disposal.',
        'Export monthly reports for ESG evidence collection and operational review.',
      ];

  // CSV export
  const handleCSVExport = () => {
    const rows = [
      ['EcoMind Sustainability Report', period],
      ['Generated', reportDate],
      [],
      ['Key Performance Indicators'],
      ['Metric', 'Value', 'Unit'],
      ...liveKpis.map(k => [k.label, k.value, k.unit]),
      [],
      ['AI Highlights'],
      ...liveHighlights.map((h, i) => [`Insight ${i + 1}`, h.text]),
      [],
      ['Strategic Recommendations'],
      ...liveRecommendations.map((r, i) => [`${i + 1}`, r]),
      [],
      ['Recent Scans'],
      ['Name', 'Category', 'Recyclability', 'Danger', 'CO2', 'Created At'],
      ...recentScans.map(scan => [
        scan.name,
        scan.category,
        `${scan.recyclability}%`,
        scan.danger,
        scan.co2,
        (scan.createdAt?.toDate?.() ?? new Date()).toLocaleString('en-US'),
      ]),
    ];

    const csv = rows.map(r => r.map(c => `"${String(c).replaceAll('"', '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EcoMind-Sustainability-Report-${period.replace(' ', '-')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // PDF via print
  const handlePDFExport = () => {
    window.print();
  };

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-modal-title"
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-3xl max-h-[92vh] sm:max-h-[90vh] flex flex-col sm:rounded-[2rem] rounded-t-[2rem] border border-white/10 bg-[#0a0a0a]/95 backdrop-blur-2xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8)]">
              {/* Modal header */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-white/8 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h2 id="report-modal-title" className="text-lg font-bold text-white">Export Report</h2>
                    <p className="text-xs text-zinc-500">Generate your enterprise sustainability report</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                  aria-label="Close report modal"
                >
                  <X className="w-4 h-4 text-zinc-400" />
                </button>
              </div>

              {/* Scrollable report preview */}
              <div id="ecomind-print-report" className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
                {/* Report header */}
                <div className="px-4 py-4 sm:p-6 rounded-2xl bg-gradient-to-br from-accent/10 via-transparent to-accent/5 border border-accent/20">
                  <div className="flex items-center gap-2 mb-3">
                    <Leaf className="w-5 h-5 text-accent" />
                    <span className="text-accent font-bold text-sm tracking-wider">ECOMIND AI · SUSTAINABILITY INTELLIGENCE REPORT</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">Environmental Performance Summary</h3>
                  <p className="text-zinc-400 text-sm">
                    Reporting Period: <span className="text-white font-medium">{period}</span> · Generated: {reportDate}
                  </p>
                </div>

                {/* KPI Grid */}
                <div>
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Target className="w-3.5 h-3.5" />
                    Key Performance Indicators
                  </h4>
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {liveKpis.map((kpi, i) => (
                      <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/8">
                        <kpi.icon className={`w-4 h-4 mb-2 ${kpi.color}`} />
                        <p className="text-lg sm:text-xl font-bold text-white">{kpi.value}<span className="text-xs text-zinc-500 ml-1 font-normal">{kpi.unit}</span></p>
                        <p className="text-[10px] sm:text-[11px] text-zinc-500 mt-1">{kpi.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Highlights */}
                <div>
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Brain className="w-3.5 h-3.5" />
                    AI-Generated Highlights
                  </h4>
                  <div className="space-y-3">
                    {liveHighlights.map((h, i) => (
                      <div key={i} className={`flex gap-3 p-4 rounded-xl border
                        ${h.type === 'positive' ? 'bg-accent/5 border-accent/15' :
                          h.type === 'warning' ? 'bg-yellow-500/5 border-yellow-500/15' :
                          'bg-blue-500/5 border-blue-500/15'}`}
                      >
                        {h.type === 'positive' ? (
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        ) : h.type === 'warning' ? (
                          <AlertTriangle className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                        ) : (
                          <Sparkles className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        )}
                        <p className="text-sm text-zinc-300 leading-relaxed">{h.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div>
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Strategic Recommendations
                  </h4>
                  <ul className="space-y-2">
                    {liveRecommendations.map((r, i) => (
                      <li key={i} className="flex gap-3 items-start text-sm text-zinc-300">
                        <span className="shrink-0 w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-bold text-zinc-400">
                          {i + 1}
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                {!isEmpty && recentScans.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Trash2 className="w-3.5 h-3.5" />
                      Recent Scan Evidence
                    </h4>
                    <div className="overflow-hidden rounded-xl border border-white/8">
                      {recentScans.map((scan, i) => (
                        <div
                          key={scan.id ?? i}
                          className="grid grid-cols-[1fr_auto_auto] gap-3 items-center px-4 py-3 bg-white/5 border-b border-white/8 last:border-b-0"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white truncate">{scan.name}</p>
                            <p className="text-[11px] text-zinc-500 capitalize">{scan.category}</p>
                          </div>
                          <span className="text-xs font-bold text-white">{scan.recyclability}%</span>
                          <span className="text-xs font-bold text-accent">{scan.co2}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Report footer */}
                <div className="pt-4 border-t border-white/8">
                  <p className="text-[11px] text-zinc-600 text-center">
                    Generated by EcoMind AI · Confidential · For internal use only · {reportDate}
                  </p>
                </div>
              </div>

              {/* Export actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 px-4 sm:px-6 py-4 sm:py-5 border-t border-white/8 shrink-0">
                <button
                  onClick={handlePDFExport}
                  className="flex items-center gap-2 flex-1 justify-center py-3 rounded-xl bg-accent text-black font-bold text-sm hover:bg-accent-dark transition-all box-glow hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Download className="w-4 h-4" />
                  Export as PDF
                </button>
                <button
                  onClick={handleCSVExport}
                  className="flex items-center gap-2 flex-1 justify-center py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                >
                  <Table2 className="w-4 h-4" />
                  Export as CSV
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
