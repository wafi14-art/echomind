'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AIWasteScanner from '@/components/AIWasteScanner';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function ScannerPage() {
  const { t } = useLanguage();

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-hidden">
        {/* Cinematic Ambient Background */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-accent/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[60%] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />
        
        <Navbar />

        <main className="flex-1 flex flex-col items-center justify-center pt-20 md:pt-32 pb-12 md:pb-24 px-4 sm:px-6 relative z-10">
          
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-xs font-semibold tracking-widest text-zinc-300 uppercase">
              {t('scannerPage.badge')}
            </span>
          </div>

          {/* Hero Heading */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              {t('scannerPage.title1')} <span className="text-glow text-accent">{t('scannerPage.title2')}</span>
            </h1>
            <p className="text-lg text-zinc-400">
              {t('scannerPage.subtitle')}
            </p>
          </div>

          {/* Scanner Component */}
          <AIWasteScanner />

        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
