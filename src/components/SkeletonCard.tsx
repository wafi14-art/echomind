'use client';

interface SkeletonCardProps {
  className?: string;
  lines?: number;
  showIcon?: boolean;
}

export function SkeletonCard({ className = '', lines = 2, showIcon = true }: SkeletonCardProps) {
  return (
    <div className={`glass-panel p-6 bg-white/3 border border-white/8 animate-pulse ${className}`}>
      <div className="flex justify-between items-start mb-4">
        {showIcon && <div className="w-10 h-10 rounded-xl skeleton" />}
        <div className="w-12 h-5 rounded-md skeleton ml-auto" />
      </div>
      <div className="space-y-2">
        <div className="w-24 h-3 rounded skeleton" />
        <div className="w-16 h-8 rounded skeleton" />
        {lines > 1 && <div className="w-20 h-3 rounded skeleton mt-1" />}
      </div>
    </div>
  );
}

export function SkeletonInsightCard({ className = '' }: { className?: string }) {
  return (
    <div className={`rounded-2xl border border-white/8 p-4 animate-pulse ${className}`}>
      <div className="flex gap-3">
        <div className="w-8 h-8 rounded-full skeleton shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="w-3/4 h-3.5 rounded skeleton" />
          <div className="w-full h-3 rounded skeleton" />
          <div className="w-2/3 h-3 rounded skeleton" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonHistoryCard({ className = '' }: { className?: string }) {
  return (
    <div className={`rounded-2xl border border-white/8 p-5 animate-pulse ${className}`}>
      <div className="flex gap-4 items-center">
        <div className="w-12 h-12 rounded-xl skeleton shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="w-1/2 h-4 rounded skeleton" />
          <div className="w-1/3 h-3 rounded skeleton" />
        </div>
        <div className="w-16 h-6 rounded-full skeleton" />
      </div>
    </div>
  );
}
