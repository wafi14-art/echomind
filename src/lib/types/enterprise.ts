// Enterprise type definitions for EcoMind
// Scalable data model ready for Firestore integration
// Collection paths:
//   /organizations/{orgId}
//   /organizations/{orgId}/members/{userId}
//   /organizations/{orgId}/facilities/{facilityId}
//   /organizations/{orgId}/reports/{reportId}

export type Role = 'admin' | 'esg_manager' | 'operator' | 'viewer';

export interface Organization {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  industry: string;
  size: 'startup' | 'smb' | 'enterprise' | 'large_enterprise';
  sustainabilityScore: number;
  createdAt: Date;
  updatedAt: Date;
  plan: 'free' | 'professional' | 'enterprise';
  settings: OrganizationSettings;
}

export interface OrganizationSettings {
  timezone: string;
  currency: string;
  co2Unit: 'kg' | 'tons';
  reportingStandard: 'ESG' | 'GHG_PROTOCOL' | 'ISO_14001' | 'CUSTOM';
  monthlyWasteTargetKg: number;
  co2ReductionTargetPercent: number;
}

export interface TeamMember {
  userId: string;
  orgId: string;
  email: string;
  displayName: string;
  photoUrl?: string;
  role: Role;
  joinedAt: Date;
  lastActiveAt: Date;
  permissions: Permission[];
}

export type Permission =
  | 'scan:create'
  | 'scan:read'
  | 'report:generate'
  | 'report:export'
  | 'facility:manage'
  | 'members:manage'
  | 'settings:edit'
  | 'analytics:view'
  | 'analytics:export';

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  admin: [
    'scan:create', 'scan:read', 'report:generate', 'report:export',
    'facility:manage', 'members:manage', 'settings:edit',
    'analytics:view', 'analytics:export',
  ],
  esg_manager: [
    'scan:create', 'scan:read', 'report:generate', 'report:export',
    'analytics:view', 'analytics:export',
  ],
  operator: ['scan:create', 'scan:read', 'analytics:view'],
  viewer: ['scan:read', 'analytics:view'],
};

export interface Facility {
  id: string;
  orgId: string;
  name: string;
  location: {
    address: string;
    city: string;
    country: string;
    lat?: number;
    lng?: number;
  };
  type: 'manufacturing' | 'office' | 'warehouse' | 'retail' | 'data_center';
  status: 'active' | 'inactive' | 'pending';
  monthlyWasteKg: number;
  sustainabilityScore: number;
  createdAt: Date;
}

export interface ScanRecord {
  id: string;
  orgId: string;
  facilityId?: string;
  scannedBy: string;
  imageUrl?: string;
  result: {
    name: string;
    recyclability: number;
    danger: string;
    co2: string;
    instructions: string;
    tips: string;
  };
  createdAt: Date;
}

export interface SustainabilityReport {
  id: string;
  orgId: string;
  title: string;
  period: { from: Date; to: Date };
  status: 'draft' | 'generated' | 'published';
  standard: OrganizationSettings['reportingStandard'];
  kpis: {
    sustainabilityScore: number;
    totalWasteAnalyzed: number;
    co2ReductionKg: number;
    recyclingEfficiencyPercent: number;
    scanCount: number;
  };
  aiHighlights: string[];
  recommendations: string[];
  generatedAt: Date;
  exportedAt?: Date;
}

export type AIInsightSeverity = 'critical' | 'warning' | 'positive' | 'milestone' | 'prediction';

export interface AIInsight {
  id: string;
  orgId: string;
  facilityId?: string;
  severity: AIInsightSeverity;
  title: string;
  message: string;
  confidence: number; // 0–100
  isRead: boolean;
  createdAt: Date;
  expiresAt?: Date;
}
