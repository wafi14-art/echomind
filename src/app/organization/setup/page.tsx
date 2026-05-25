'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import { Building2, CheckCircle2, ChevronRight, Target, Globe2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import ProtectedRoute from '@/components/ProtectedRoute';
import { markOnboardingStepComplete } from '@/lib/onboarding/progress';

export default function OrganizationSetupPage() {
  const [saved, setSaved] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    markOnboardingStepComplete('organization');
    setSaved(true);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-black text-white flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-20 sm:py-24 mt-6 sm:mt-8">
          <PageTransition>
            <div className="mb-7 sm:mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest mb-4">
                <Building2 className="w-4 h-4" />
                Organization Setup
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight mb-3">Configure your sustainability workspace</h1>
              <p className="text-zinc-400 max-w-2xl">
                Set your organization profile, reporting standard, and baseline targets. This completes the first onboarding step.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-4 sm:gap-6">
              <section className="lg:col-span-2 glass-panel rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">Organization Name</label>
                  <input defaultValue="Acme Corporation" className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-accent/50" />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">Industry</label>
                    <select defaultValue="Manufacturing" className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-accent/50">
                      <option>Manufacturing</option>
                      <option>Retail</option>
                      <option>Office Operations</option>
                      <option>Logistics</option>
                      <option>Hospitality</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">Reporting Standard</label>
                    <select defaultValue="ESG" className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-accent/50">
                      <option>ESG</option>
                      <option>GHG_PROTOCOL</option>
                      <option>ISO_14001</option>
                      <option>CUSTOM</option>
                    </select>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">Monthly Waste Target (kg)</label>
                    <input type="number" defaultValue={5000} className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-accent/50" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">CO2 Reduction Target (%)</label>
                    <input type="number" defaultValue={25} className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-accent/50" />
                  </div>
                </div>
                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-black px-5 py-3 font-bold hover:bg-accent-dark transition-all box-glow">
                  Save Organization
                  <ChevronRight className="w-4 h-4" />
                </button>
              </section>

              <aside className="glass-panel rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 space-y-4">
                <Target className="w-8 h-8 text-accent" />
                <h2 className="font-bold text-white">What this unlocks</h2>
                <p className="text-sm text-zinc-400">Your dashboard can compare scans against baseline targets and produce executive-ready reports.</p>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <Globe2 className="w-4 h-4 text-accent" />
                  ESG, GHG Protocol, and ISO 14001-ready metadata
                </div>
                {saved && (
                  <div className="rounded-xl border border-accent/20 bg-accent/10 p-4">
                    <div className="flex items-center gap-2 text-accent font-bold text-sm mb-1">
                      <CheckCircle2 className="w-4 h-4" />
                      Step completed
                    </div>
                    <Link href="/dashboard" className="text-xs text-white underline underline-offset-4">Back to onboarding</Link>
                  </div>
                )}
              </aside>
            </form>
          </PageTransition>
        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}
