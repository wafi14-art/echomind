// useOrganization — stub hook ready for Firestore wiring
// Replace the stub return value with real Firestore queries
// when Firestore organization collections are set up.

'use client';

import { useAuth } from '@/lib/auth/AuthContext';
import type { Organization, TeamMember, Facility, Role } from '@/lib/types/enterprise';

interface UseOrganizationReturn {
  org: Organization | null;
  member: TeamMember | null;
  role: Role;
  facilities: Facility[];
  isLoading: boolean;
  hasPermission: (permission: string) => boolean;
}

// Stub data — replace with Firestore reads
const STUB_ORG: Organization = {
  id: 'org_demo',
  name: 'Acme Corporation',
  slug: 'acme-corp',
  industry: 'Manufacturing',
  size: 'enterprise',
  sustainabilityScore: 94,
  createdAt: new Date(),
  updatedAt: new Date(),
  plan: 'professional',
  settings: {
    timezone: 'UTC',
    currency: 'USD',
    co2Unit: 'kg',
    reportingStandard: 'ESG',
    monthlyWasteTargetKg: 5000,
    co2ReductionTargetPercent: 25,
  },
};

export function useOrganization(): UseOrganizationReturn {
  const { user } = useAuth();

  // TODO: Replace with Firestore query
  // const orgDoc = await getDoc(doc(db, 'organizations', orgId));

  if (!user) {
    return {
      org: null,
      member: null,
      role: 'viewer',
      facilities: [],
      isLoading: false,
      hasPermission: () => false,
    };
  }

  // Stub: authenticated users get admin role on demo org
  const stubMember: TeamMember = {
    userId: user.uid,
    orgId: STUB_ORG.id,
    email: user.email ?? '',
    displayName: user.displayName ?? 'Admin User',
    role: 'admin',
    joinedAt: new Date(),
    lastActiveAt: new Date(),
    permissions: [
      'scan:create', 'scan:read', 'report:generate', 'report:export',
      'facility:manage', 'members:manage', 'settings:edit',
      'analytics:view', 'analytics:export',
    ],
  };

  return {
    org: STUB_ORG,
    member: stubMember,
    role: 'admin',
    facilities: [],
    isLoading: false,
    hasPermission: (permission: string) =>
      stubMember.permissions.includes(permission as any),
  };
}
