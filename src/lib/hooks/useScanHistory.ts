'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth/AuthContext';
import {
  subscribeToScanHistory,
  computeMetrics,
  groupScansByDay,
  groupScansByCategory,
  type ScanRecord,
  type DashboardMetrics,
} from '@/lib/services/scanService';

export interface UseScanHistoryReturn {
  scans: ScanRecord[];
  metrics: DashboardMetrics;
  weeklyData: { name: string; scanned: number; recycled: number }[];
  categoryData: { name: string; value: number }[];
  loading: boolean;
  isEmpty: boolean;
}

export function useScanHistory(limit = 50): UseScanHistoryReturn {
  const { user } = useAuth();
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setScans([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsub = subscribeToScanHistory(user.uid, limit, (data) => {
      setScans(data);
      setLoading(false);
    });

    return unsub;
  }, [user, limit]);

  const metrics = computeMetrics(scans);
  const weeklyData = groupScansByDay(scans);
  const categoryData = groupScansByCategory(scans);

  return {
    scans,
    metrics,
    weeklyData,
    categoryData,
    loading,
    isEmpty: !loading && scans.length === 0,
  };
}
