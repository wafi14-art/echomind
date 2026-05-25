'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DashboardMetrics from '@/components/DashboardMetrics';
import DashboardCharts from '@/components/DashboardCharts';
import DashboardAIInsights from '@/components/DashboardAIInsights';
import DashboardOnboarding from '@/components/DashboardOnboarding';
import DemoModeBar from '@/components/DemoModeBar';
import PageTransition from '@/components/PageTransition';
import { Download, Plus, Shield, History } from 'lucide-react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useOrganization } from '@/lib/hooks/useOrganization';
import { useAuth } from '@/lib/auth/AuthContext';
import Link from 'next/link';

export default function DashboardPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { org, role } = useOrganization();

  const [isNewUser, setIsNewUser] = useState(false);
  const [demoMode, setDemoMode] = useState(true);

  const roleLabels: Record<string, string> = {
    admin: 'Admin',
    esg_manager: 'ESG Manager',
    operator: 'Operator',
    viewer: 'Viewer',
  };

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'User';

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#000000] text-white flex flex-col">
        {/* Demo mode bar — shown at very top, above navbar */}
        {demoMode && <DemoModeBar onDismiss={() => setDemoMode(false)} />}

        <Navbar />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-16 md:py-24 mt-4 md:mt-8">
          <PageTransition>
            {/* Dashboard Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 md:mb-12">
              <div>
                {org && (
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-3">
                    <Shield className="w-3 h-3 text-accent" />
                    <span className="text-[11px] font-semibold text-zinc-400">
                      <span className="text-accent">{roleLabels[role]}</span>
                      {' · '}{org.name}
                    </span>
                  </div>
                )}
                <h1 className="text-4xl font-bold tracking-tight mb-2">
                  {t('dashboard.systemPrefix')}
                  <span className="text-glow text-accent">{t('dashboard.systemSuffix')}</span>{' '}
                  {t('dashboard.title')}
                </h1>
                <p className="text-zinc-400">
                  Welcome back, <span className="text-white font-medium">{displayName}</span>.{' '}
                  {isNewUser
                    ? "Let's set up your environmental intelligence workspace."
                    : t('dashboard.subtitle')}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 items-center">
                {/* Toggle onboarding */}
                <button
                  onClick={() => setIsNewUser(p => !p)}
                  className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors font-mono border border-white/5 px-3 py-1.5 rounded-lg"
                  title="Toggle onboarding preview"
                >
                  {isNewUser ? 'View: Onboarding' : 'View: Dashboard'}
                </button>

                {/* History shortcut */}
                <Link
                  href="/history"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                >
                  <History className="w-4 h-4" />
                  History
                </Link>

                <Link
                  href="/reports/new"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                >
                  <Download className="w-4 h-4" />
                  {t('dashboard.exportReport')}
                </Link>

                <Link href="/facilities/connect" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-black hover:bg-accent-dark transition-all box-glow text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  <Plus className="w-4 h-4" />
                  {t('dashboard.connectFacility')}
                </Link>
              </div>
            </div>

            {/* Content */}
            {isNewUser ? (
              <DashboardOnboarding onSkip={() => setIsNewUser(false)} />
            ) : (
              <>
                <DashboardMetrics />
                <div className="grid lg:grid-cols-3 gap-6 mt-6">
                  <div className="lg:col-span-2">
                    <DashboardCharts />
                  </div>
                  <div className="lg:col-span-1">
                    <DashboardAIInsights />
                  </div>
                </div>
              </>
            )}
          </PageTransition>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
