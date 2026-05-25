'use client';

import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { useScanHistory } from '@/lib/hooks/useScanHistory';

// Fallback demo data shown before any real scans exist
const FALLBACK_WEEKLY = [
  { name: 'Mon', scanned: 120, recycled: 95 },
  { name: 'Tue', scanned: 180, recycled: 150 },
  { name: 'Wed', scanned: 150, recycled: 130 },
  { name: 'Thu', scanned: 220, recycled: 190 },
  { name: 'Fri', scanned: 280, recycled: 250 },
  { name: 'Sat', scanned: 190, recycled: 170 },
  { name: 'Sun', scanned: 110, recycled: 90 },
];

const FALLBACK_CATEGORY = [
  { name: 'Plastics', value: 45 },
  { name: 'E-Waste', value: 25 },
  { name: 'Paper', value: 20 },
  { name: 'Organic', value: 10 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel p-3 bg-[#0a0a0a]/90 border border-white/10 rounded-xl shadow-xl">
        <p className="text-white font-medium text-sm mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-xs mb-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-zinc-400 capitalize">{entry.name}:</span>
            <span className="text-white font-bold">{entry.value} items</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardCharts() {
  const [mounted, setMounted] = useState(false);
  const { t } = useLanguage();
  const { weeklyData, categoryData, isEmpty, loading } = useScanHistory(200);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Use live data if available, else show fallback
  const displayWeekly = (isEmpty || loading) ? FALLBACK_WEEKLY : weeklyData;
  const displayCategory = (isEmpty || loading || categoryData.length === 0) ? FALLBACK_CATEGORY : categoryData;

  if (!mounted) return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex-1 min-h-[400px] w-full animate-pulse bg-white/5 rounded-[2rem]" />
      <div className="flex-1 min-h-[300px] w-full animate-pulse bg-white/5 rounded-[2rem]" />
    </div>
  );

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Main Area Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-panel p-4 sm:p-6 bg-white/5 border border-white/10 rounded-2xl sm:rounded-[2rem] flex flex-col min-h-[280px] sm:min-h-[400px]"
      >
        <div className="mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">{t('dashboard.charts.volumeTitle')}</h3>
              <p className="text-sm text-zinc-400">{t('dashboard.charts.volumeDesc')}</p>
            </div>
            {!isEmpty && !loading && (
              <span className="text-[11px] font-semibold px-2 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent">
                Live Data
              </span>
            )}
          </div>
        </div>

        <div className="flex-1 w-full min-h-[220px] sm:min-h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={displayWeekly} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRecycled" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#00ff80" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00ff80" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorScanned" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#ffffff" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="scanned" stroke="#ffffff" strokeWidth={2} fillOpacity={1} fill="url(#colorScanned)" />
              <Area type="monotone" dataKey="recycled" stroke="#00ff80" strokeWidth={2} fillOpacity={1} fill="url(#colorRecycled)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Category Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="glass-panel p-4 sm:p-6 bg-white/5 border border-white/10 rounded-2xl sm:rounded-[2rem] flex flex-col min-h-[220px] sm:min-h-[300px]"
      >
        <div className="mb-6">
          <h3 className="text-lg font-bold text-white">{t('dashboard.charts.categoryTitle')}</h3>
          <p className="text-sm text-zinc-400">{t('dashboard.charts.categoryDesc')}</p>
        </div>

        <div className="flex-1 w-full min-h-[160px] sm:min-h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={displayCategory} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <XAxis type="number" hide />
              <YAxis
                dataKey="name"
                type="category"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#ffffff', fontSize: 12, fontWeight: 500 }}
                width={80}
              />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} content={<CustomTooltip />} />
              <Bar
                dataKey="value"
                fill="#00ff80"
                radius={[0, 4, 4, 0]}
                barSize={20}
                background={{ fill: 'rgba(255,255,255,0.05)', radius: [0, 4, 4, 0] } as any}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}
