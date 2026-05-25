'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, ChevronDown, Clock, Leaf,
  Trash2, Zap, AlertTriangle, Package, RefreshCw,
  Info, TrendingUp, ScanLine, History
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import {
  AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip
} from 'recharts';
import { SkeletonHistoryCard } from '@/components/SkeletonCard';
import { deleteScan, type ScanRecord, type WasteCategory } from '@/lib/services/scanService';
import { useAuth } from '@/lib/auth/AuthContext';

// ── Category config ───────────────────────────────────────────────────────────
const CATEGORY_COLORS: Record<WasteCategory | 'other', { bg: string; border: string; text: string; dot: string }> = {
  plastics:  { bg: 'bg-blue-500/10',   border: 'border-blue-500/20',   text: 'text-blue-400',   dot: '#60a5fa' },
  'e-waste': { bg: 'bg-red-500/10',    border: 'border-red-500/20',    text: 'text-red-400',    dot: '#f87171' },
  organic:   { bg: 'bg-accent/10',     border: 'border-accent/20',     text: 'text-accent',     dot: '#00ff80' },
  paper:     { bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', text: 'text-yellow-400', dot: '#facc15' },
  glass:     { bg: 'bg-cyan-500/10',   border: 'border-cyan-500/20',   text: 'text-cyan-400',   dot: '#22d3ee' },
  metal:     { bg: 'bg-zinc-400/10',   border: 'border-zinc-400/20',   text: 'text-zinc-300',   dot: '#a1a1aa' },
  hazardous: { bg: 'bg-orange-500/10', border: 'border-orange-500/20', text: 'text-orange-400', dot: '#fb923c' },
  other:     { bg: 'bg-purple-500/10', border: 'border-purple-500/20', text: 'text-purple-400', dot: '#c084fc' },
};

const ICON_MAP: Record<string, LucideIcon> = {
  refresh: RefreshCw, zap: Zap, leaf: Leaf,
  alert: AlertTriangle, box: Package,
};

const FILTER_TABS = [
  { id: 'all',       label: 'All' },
  { id: 'plastics',  label: 'Plastics' },
  { id: 'e-waste',   label: 'E-Waste' },
  { id: 'organic',   label: 'Organic' },
  { id: 'paper',     label: 'Paper' },
  { id: 'metal',     label: 'Metal' },
  { id: 'glass',     label: 'Glass' },
  { id: 'hazardous', label: 'Hazardous' },
];

// ── Impact trend chart ────────────────────────────────────────────────────────
function ImpactTrendChart({ scans }: { scans: ScanRecord[] }) {
  const data = [...scans].reverse().slice(-15).map((s, i) => ({
    i,
    recyclability: s.recyclability,
    name: s.name.split(' ')[0],
  }));

  if (data.length < 2) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-4 sm:p-6 border border-white/10 rounded-2xl sm:rounded-[2rem] mb-4 sm:mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-accent" />
            Recyclability Trend
          </h3>
          <p className="text-xs text-zinc-500 mt-0.5">Last {data.length} scans</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold text-white">
            {Math.round(data.reduce((s, d) => s + d.recyclability, 0) / data.length)}%
          </p>
          <p className="text-[11px] text-zinc-500">Avg recyclability</p>
        </div>
      </div>
      <div className="h-24">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 0, left: -40, bottom: 0 }}>
            <defs>
              <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#00ff80" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00ff80" stopOpacity={0}   />
              </linearGradient>
            </defs>
            <XAxis dataKey="i" hide />
            <YAxis domain={[0, 100]} hide />
            <Tooltip
              content={({ active, payload }) =>
                active && payload?.[0] ? (
                  <div className="bg-black/90 border border-white/10 rounded-lg px-3 py-1.5">
                    <p className="text-accent text-xs font-bold">{payload[0].value}% recyclable</p>
                    <p className="text-zinc-500 text-[10px]">{payload[0].payload.name}</p>
                  </div>
                ) : null
              }
            />
            <Area
              type="monotone" dataKey="recyclability"
              stroke="#00ff80" strokeWidth={2}
              fillOpacity={1} fill="url(#trendGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

// ── Scan card ─────────────────────────────────────────────────────────────────
function ScanCard({
  scan,
  index,
  onDelete,
}: {
  scan: ScanRecord;
  index: number;
  onDelete: (scan: ScanRecord) => Promise<void>;
}) {
  const [expanded, setExpanded] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const cfg = CATEGORY_COLORS[scan.category] ?? CATEGORY_COLORS.other;
  const Icon = ICON_MAP[scan.iconType] ?? Package;

  const date = scan.createdAt?.toDate?.() ?? new Date();
  const formattedDate = date.toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
  const formattedTime = date.toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit',
  });

  const handleDelete = async () => {
    if (!scan.id || deleting) return;
    const confirmed = window.confirm(`Delete "${scan.name}" from scan history?`);
    if (!confirmed) return;

    setDeleting(true);
    try {
      await onDelete(scan);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.4 }}
      className={`rounded-2xl border transition-all duration-300 overflow-hidden
        ${expanded ? `${cfg.bg} ${cfg.border}` : 'border-white/8 bg-white/3 hover:bg-white/5 hover:border-white/15'}`}
    >
      {/* Collapsed row */}
      <button
        onClick={() => setExpanded(p => !p)}
        className="w-full p-3 sm:p-5 flex items-center gap-3 sm:gap-4 text-left"
        aria-expanded={expanded}
      >
        {/* Category icon */}
        <div className={`shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center border ${cfg.bg} ${cfg.border}`}>
          <Icon className={`w-5 h-5 ${cfg.text}`} />
        </div>

        {/* Main info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white truncate">{scan.name}</p>
          <div className="flex items-center gap-3 mt-1 flex-wrap">
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.text} border ${cfg.border} capitalize`}>
              {scan.category.replace('-', '-')}
            </span>
            <span className="text-[11px] text-zinc-600 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formattedDate} · {formattedTime}
            </span>
          </div>
        </div>

        {/* Right side metrics */}
        <div className="shrink-0 flex items-center gap-2 sm:gap-4">
          {/* Recyclability mini bar */}
          <div className="hidden sm:flex flex-col items-end gap-1">
            <span className="text-xs font-bold text-white">{scan.recyclability}%</span>
            <div className="w-20 h-1 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${scan.recyclability > 60 ? 'bg-accent' : scan.recyclability > 30 ? 'bg-yellow-500' : 'bg-red-500'}`}
                style={{ width: `${scan.recyclability}%` }}
              />
            </div>
            <span className="text-[10px] text-zinc-600">recyclable</span>
          </div>

          {/* Confidence */}
          <div className="hidden md:flex flex-col items-center">
            <span className="text-xs font-bold text-white">{scan.confidenceScore}%</span>
            <span className="text-[10px] text-zinc-600">AI confidence</span>
          </div>

          {/* CO₂ */}
          <div className="hidden lg:flex flex-col items-end">
            <span className="text-xs font-bold text-accent">{scan.co2}</span>
            <span className="text-[10px] text-zinc-600">CO₂ saved</span>
          </div>

          <ChevronDown
            className={`w-4 h-4 text-zinc-500 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {/* Expanded detail panel */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-3 sm:px-5 pb-3 sm:pb-5 border-t border-white/8 pt-3 sm:pt-4 grid sm:grid-cols-2 gap-3 sm:gap-4">
              {/* Stats row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-white/5 border border-white/8">
                  <p className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">Recyclability</p>
                  <p className="text-lg font-bold text-white">{scan.recyclability}%</p>
                  <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${scan.recyclability}%` }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                      className={`h-full rounded-full ${scan.recyclability > 60 ? 'bg-accent' : 'bg-yellow-500'}`}
                    />
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/8">
                  <p className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">Danger Level</p>
                  <p className={`text-lg font-bold ${['High', 'Critical', 'Extreme'].includes(scan.danger) ? 'text-red-400' : 'text-white'}`}>
                    {scan.danger}
                  </p>
                  <p className="text-[10px] text-accent mt-1">CO₂: {scan.co2}</p>
                </div>
              </div>

              {/* Instructions */}
              <div className="p-4 rounded-xl border-l-4 border-l-accent bg-accent/5 border border-accent/15">
                <h4 className="text-xs font-bold text-white flex items-center gap-2 mb-2">
                  <Info className="w-3.5 h-3.5 text-accent" />
                  Recommended Action
                </h4>
                <p className="text-xs text-zinc-300 leading-relaxed mb-2">{scan.instructions}</p>
                <div className="text-[11px] text-accent bg-accent/10 px-2 py-1.5 rounded-md border border-accent/20">
                  <span className="font-semibold">Tip: </span>{scan.tips}
                </div>
              </div>

              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 hover:bg-red-500/15 disabled:opacity-50 disabled:cursor-not-allowed text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {deleting ? 'Deleting...' : 'Delete record'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Empty state ───────────────────────────────────────────────────────────────
function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-24 text-center"
    >
      <div className="w-20 h-20 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center mb-6">
        <History className="w-10 h-10 text-zinc-600" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">No scans yet</h3>
      <p className="text-zinc-500 text-sm max-w-xs leading-relaxed mb-8">
        Your sustainability intelligence archive is empty. Run your first AI scan to start building your environmental impact record.
      </p>
      <Link
        href="/scanner"
        className="flex items-center gap-2 bg-accent text-black px-6 py-3 rounded-xl font-bold text-sm hover:bg-accent-dark transition-all box-glow hover:-translate-y-0.5"
      >
        <ScanLine className="w-4 h-4" />
        Run First Scan
      </Link>
    </motion.div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
interface ScanHistoryProps {
  scans: ScanRecord[];
  loading: boolean;
}

export default function ScanHistory({ scans, loading }: ScanHistoryProps) {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [deleteError, setDeleteError] = useState('');

  const filtered = useMemo(() => {
    let list = scans;
    if (activeFilter !== 'all') {
      list = list.filter(s => s.category === activeFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.category.includes(q) ||
        s.danger.toLowerCase().includes(q)
      );
    }
    return list;
  }, [scans, search, activeFilter]);

  const handleDeleteScan = async (scan: ScanRecord) => {
    if (!user || !scan.id) return;
    setDeleteError('');
    try {
      await deleteScan(user.uid, scan.id);
    } catch (error) {
      console.error('Failed to delete scan:', error);
      setDeleteError('Could not delete this scan. Please try again.');
      throw error;
    }
  };

  return (
    <div className="space-y-6">
      {/* Trend chart */}
      {!loading && scans.length > 1 && <ImpactTrendChart scans={scans} />}

      {/* Search + filter bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          <input
            type="text"
            placeholder="Search waste types, categories..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-accent/40 focus:bg-white/8 transition-all"
          />
        </div>

        {/* Total count badge */}
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 shrink-0">
          <Trash2 className="w-4 h-4 text-accent" />
          <span className="text-sm font-semibold text-white">{scans.length}</span>
          <span className="text-xs text-zinc-500">total scans</span>
        </div>
      </div>

      {/* Category filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {FILTER_TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
              ${activeFilter === tab.id
                ? 'bg-accent text-black shadow-[0_0_20px_rgba(0,255,128,0.3)]'
                : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white border border-white/8'
              }`}
          >
            {tab.label}
            {tab.id !== 'all' && (
              <span className={`ml-1.5 ${activeFilter === tab.id ? 'text-black/60' : 'text-zinc-600'}`}>
                ({scans.filter(s => s.category === tab.id).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {deleteError && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {deleteError}
        </div>
      )}

      {/* List */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => <SkeletonHistoryCard key={i} />)}
        </div>
      ) : scans.length === 0 ? (
        <EmptyState />
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-zinc-500 text-sm">No scans match your search or filter.</p>
          <button
            onClick={() => { setSearch(''); setActiveFilter('all'); }}
            className="mt-3 text-accent text-xs underline underline-offset-4"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <motion.div layout className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((scan, i) => (
              <ScanCard key={scan.id} scan={scan} index={i} onDelete={handleDeleteScan} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
