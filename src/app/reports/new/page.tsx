'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FileBarChart2, CheckCircle2, Download, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import ProtectedRoute from '@/components/ProtectedRoute';
import ReportExportModal from '@/components/ReportExportModal';
import { useScanHistory } from '@/lib/hooks/useScanHistory';
import { markOnboardingStepComplete } from '@/lib/onboarding/progress';

export default function NewReportPage() {
  const [reportOpen, setReportOpen] = useState(false);
  const [generated, setGenerated] = useState(false);
  const { metrics, scans } = useScanHistory(200);

  const handleGenerate = () => {
    markOnboardingStepComplete('report');
    setGenerated(true);
    setReportOpen(true);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-black text-white flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-20 sm:py-24 mt-6 sm:mt-8">
          <PageTransition>
            <div className="mb-7 sm:mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest mb-4">
                <FileBarChart2 className="w-4 h-4" />
                Report Generator
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight mb-3">Generate your first sustainability report</h1>
              <p className="text-zinc-400 max-w-2xl">
                Compile KPI summaries, AI highlights, strategic recommendations, and recent scan evidence into an exportable report.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
              <section className="lg:col-span-2 glass-panel rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
                <div className="grid grid-cols-2 gap-3 mb-5 sm:mb-6">
                  {[
                    ['Total Scans', metrics.totalScans || scans.length],
                    ['CO2 Reduction', `${metrics.co2ReductionKg.toFixed(1)} kg`],
                    ['Recycling Efficiency', `${metrics.recyclingEfficiency}%`],
                    ['Sustainability Score', `${metrics.sustainabilityScore}/100`],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border border-white/10 bg-black/30 p-4">
                      <p className="text-xs text-zinc-500 uppercase tracking-widest mb-2">{label}</p>
                      <p className="text-2xl font-bold text-white">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-accent/20 bg-accent/5 p-5 mb-6">
                  <h2 className="font-bold text-white flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-accent" />
                    AI report package
                  </h2>
                  <p className="text-sm text-zinc-400">
                    The generated report includes KPI cards, AI-generated highlights, recommendations, and the latest scan evidence from history.
                  </p>
                </div>

                <button
                  onClick={handleGenerate}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-black px-5 py-3 font-bold hover:bg-accent-dark transition-all box-glow"
                >
                  <Download className="w-4 h-4" />
                  Generate and Export Report
                </button>
              </section>

              <aside className="glass-panel rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
                <FileBarChart2 className="w-8 h-8 text-accent mb-4" />
                <h2 className="font-bold text-white mb-2">Report status</h2>
                <p className="text-sm text-zinc-400 mb-4">
                  Generate once to complete onboarding. You can still regenerate reports later from the dashboard.
                </p>
                {generated && (
                  <div className="rounded-xl border border-accent/20 bg-accent/10 p-4">
                    <div className="flex items-center gap-2 text-accent font-bold text-sm mb-1">
                      <CheckCircle2 className="w-4 h-4" />
                      Step completed
                    </div>
                    <Link href="/dashboard" className="text-xs text-white underline underline-offset-4">Back to onboarding</Link>
                  </div>
                )}
              </aside>
            </div>
          </PageTransition>
        </main>
        <Footer />
        <ReportExportModal isOpen={reportOpen} onClose={() => setReportOpen(false)} />
      </div>
    </ProtectedRoute>
  );
}
