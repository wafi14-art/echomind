'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';
import { db } from '@/lib/firebase/config';
import { collection, addDoc } from 'firebase/firestore';
import { DEMO_SCANS } from '@/lib/demo/seedData';

type SeedState = 'idle' | 'loading' | 'done';

interface DemoModeBarProps {
  onDismiss?: () => void;
}

export default function DemoModeBar({ onDismiss }: DemoModeBarProps) {
  const { user } = useAuth();
  const [seedState, setSeedState] = useState<SeedState>('idle');
  const [dismissed, setDismissed] = useState(false);

  const handleSeedData = async () => {
    if (!user || seedState !== 'idle') return;
    setSeedState('loading');
    try {
      const colRef = collection(db, 'users', user.uid, 'scans');
      await Promise.all(
        DEMO_SCANS.map(scan => addDoc(colRef, { ...scan, userId: user.uid }))
      );
      setSeedState('done');
    } catch (err) {
      console.error('Demo seed failed:', err);
      setSeedState('idle');
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="bg-gradient-to-r from-accent/15 via-accent/8 to-accent/15 border-b border-accent/20 px-6 py-3">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 shrink-0">
                  <Sparkles className="w-4 h-4 text-accent" />
                  <span className="text-xs font-bold text-accent uppercase tracking-widest">Demo Mode</span>
                </div>
                <span className="text-xs text-zinc-400 hidden sm:block">
                  Showcasing realistic enterprise sustainability data
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {seedState === 'done' ? (
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-accent">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Demo data loaded!
                  </span>
                ) : (
                  <button
                    onClick={handleSeedData}
                    disabled={seedState === 'loading'}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-black text-xs font-bold hover:bg-accent-dark transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {seedState === 'loading' ? (
                      <><Loader2 className="w-3 h-3 animate-spin" /> Loading...</>
                    ) : (
                      <><Sparkles className="w-3 h-3" /> Load Demo Data</>
                    )}
                  </button>
                )}

                <button
                  onClick={handleDismiss}
                  className="w-6 h-6 rounded-md flex items-center justify-center text-zinc-500 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Dismiss demo bar"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
