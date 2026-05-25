'use client';

import { useEffect, useState } from 'react';

export type OnboardingStepKey = 'organization' | 'scan' | 'report' | 'facility';

const STORAGE_KEY = 'ecomind-onboarding-completed';
const PROGRESS_EVENT = 'ecomind-onboarding-progress';

function readCompletedSteps(): OnboardingStepKey[] {
  if (typeof window === 'undefined') return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as OnboardingStepKey[];
  } catch {
    return [];
  }
}

export function markOnboardingStepComplete(step: OnboardingStepKey) {
  if (typeof window === 'undefined') return;

  const next = Array.from(new Set([...readCompletedSteps(), step]));
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT));
}

export function useOnboardingProgress() {
  const [completedSteps, setCompletedSteps] = useState<OnboardingStepKey[]>([]);

  useEffect(() => {
    const sync = () => setCompletedSteps(readCompletedSteps());
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener('storage', sync);

    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return {
    completedSteps,
    isComplete: (step: OnboardingStepKey) => completedSteps.includes(step),
  };
}
