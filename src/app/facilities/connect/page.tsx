'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import { CheckCircle2, Plug, MapPin, RadioTower } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import ProtectedRoute from '@/components/ProtectedRoute';
import { markOnboardingStepComplete } from '@/lib/onboarding/progress';

export default function ConnectFacilityPage() {
  const [saved, setSaved] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    markOnboardingStepComplete('facility');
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
                <Plug className="w-4 h-4" />
                Facility Connection
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight mb-3">Connect your first facility</h1>
              <p className="text-zinc-400 max-w-2xl">
                Register a physical location so scans, reports, and sustainability targets can be tracked by facility.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-4 sm:gap-6">
              <section className="lg:col-span-2 glass-panel rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">Facility Name</label>
                  <input defaultValue="Main Production Facility" className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-accent/50" />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">Facility Type</label>
                    <select defaultValue="manufacturing" className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-accent/50">
                      <option value="manufacturing">Manufacturing</option>
                      <option value="warehouse">Warehouse</option>
                      <option value="office">Office</option>
                      <option value="retail">Retail</option>
                      <option value="data_center">Data Center</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">Monthly Waste Baseline (kg)</label>
                    <input type="number" defaultValue={1200} className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-accent/50" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">Address</label>
                  <input defaultValue="Jl. Industri Hijau No. 12" className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-accent/50" />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">City</label>
                    <input defaultValue="Jakarta" className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-accent/50" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">Country</label>
                    <input defaultValue="Indonesia" className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-accent/50" />
                  </div>
                </div>
                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-black px-5 py-3 font-bold hover:bg-accent-dark transition-all box-glow">
                  Connect Facility
                  <Plug className="w-4 h-4" />
                </button>
              </section>

              <aside className="glass-panel rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 space-y-4">
                <MapPin className="w-8 h-8 text-accent" />
                <h2 className="font-bold text-white">Facility tracking</h2>
                <p className="text-sm text-zinc-400">
                  Facility metadata lets EcoMind separate operational performance by location and compare waste streams over time.
                </p>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <RadioTower className="w-4 h-4 text-accent" />
                  Ready for future IoT/bin integrations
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
