'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function AmbientBackground() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-[#000000]">
      {/* Subtle Noise Texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] z-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Floating Gradient Orbs — disabled when prefers-reduced-motion */}
      {reducedMotion ? (
        <>
          {/* Static fallback orbs */}
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-accent/5 blur-[150px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-accent/4 blur-[150px]" />
        </>
      ) : (
        <>
          <motion.div
            animate={{
              x: [0, 80, -40, 0],
              y: [0, -40, 80, 0],
              scale: [1, 1.15, 0.9, 1],
            }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-accent/5 blur-[150px]"
          />
          <motion.div
            animate={{
              x: [0, -80, 40, 0],
              y: [0, 80, -40, 0],
              scale: [1, 0.85, 1.15, 1],
            }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-accent/5 blur-[150px]"
          />
        </>
      )}
    </div>
  );
}
