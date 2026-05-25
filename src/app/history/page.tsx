'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScanHistory from '@/components/ScanHistory';
import PageTransition from '@/components/PageTransition';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useScanHistory } from '@/lib/hooks/useScanHistory';
import { History, Leaf, TrendingUp, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HistoryPage() {
  const { scans, metrics, loading } = useScanHistory(100);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#000000] text-white flex flex-col">
        <Navbar />

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-20 sm:py-24 mt-6 sm:mt-8">
          <PageTransition>
            {/* Page header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-10">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                    <History className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-xs font-bold text-accent uppercase tracking-widest">
                    Sustainability Archive
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-bold tracking-tight mb-2">
                  Scan <span className="text-glow text-accent">History</span>
                </h1>
                <p className="text-zinc-400 text-sm">
                  Your complete environmental intelligence record — every AI scan, permanently archived.
                </p>
              </div>
            </div>

            {/* Quick stats row */}
            {!loading && scans.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="grid grid-cols-3 gap-2 sm:gap-4 mb-6 sm:mb-8"
              >
                {[
                  { icon: TrendingUp, label: 'Total Scans', value: metrics.totalScans, suffix: '', color: 'text-white' },
                  { icon: Leaf,       label: 'CO₂ Saved',   value: metrics.co2ReductionKg, suffix: ' kg', color: 'text-accent' },
                  { icon: Zap,        label: 'Avg Efficiency', value: metrics.recyclingEfficiency, suffix: '%', color: 'text-blue-400' },
                ].map((stat, i) => (
                  <div key={i} className="glass-panel p-3 sm:p-4 border border-white/10 text-center rounded-2xl">
                    <stat.icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 mx-auto mb-1.5 sm:mb-2 ${stat.color}`} />
                    <p className={`text-base sm:text-xl font-bold ${stat.color}`}>{stat.value}{stat.suffix}</p>
                    <p className="text-[10px] sm:text-[11px] text-zinc-500 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Main history browser */}
            <ScanHistory scans={scans} loading={loading} />
          </PageTransition>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
