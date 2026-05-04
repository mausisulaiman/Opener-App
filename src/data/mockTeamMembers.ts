export type TeamRole = 'owner' | 'admin' | 'editor' | 'viewer';
export interface TeamPermissions {
  canPostOpenings: boolean;
  canEditOpenings: boolean;
  canDeleteOpenings: boolean;
  canManageApplications: boolean;
  canMessage: boolean;
  canManageTeam: boolean;
  canViewAnalytics: boolean;
  canManagePayments: boolean;
}
export const rolePermissions: Record<TeamRole, TeamPermissions> = {
  owner: {
    canPostOpenings: true,
    canEditOpenings: true,
    canDeleteOpenings: true,
    canManageApplications: true,
    canMessage: true,
    canManageTeam: true,
    canViewAnalytics: true,
    canManagePayments: true
  },
  admin: {
    canPostOpenings: true,
    canEditOpenings: true,
    canDeleteOpenings: true,
    canManageApplications: true,
    canMessage: true,
    canManageTeam: true,
    canViewAnalytics: true,
    canManagePayments: false
  },
  editor: {
    canPostOpenings: true,
    canEditOpenings: true,
    canDeleteOpenings: false,
    canManageApplications: true,
    canMessage: true,
    canManageTeam: false,
    canViewAnalytics: true,
    canManagePayments: false
  },
  viewer: {
    canPostOpenings: false,
    canEditOpenings: false,
    canDeleteOpenings: false,
    canManageApplications: false,
    canMessage: false,
    canManageTeam: false,
    canViewAnalytics: true,
    canManagePayments: false
  }
};
export interface TeamMember {
  id: string;
  teamId: string;
  userId: string;

  // User info
  name: string;
  email: string;
  avatar?: string;

  // Role & permissions
  role: TeamRole;
  customPermissions?: Partial<TeamPermissions>;

  // Status
  status: 'active' | 'invited' | 'inactive';
  invitedAt?: string;
  joinedAt?: string;
  lastActive?: string;

  // Activity
  openingsPosted: number;
  applicationsReviewed: number;
  messagesHandled: number;
}
export interface Team {
  id: string;
  promoterId: string;
  name: string;

  // Members
  members: TeamMember[];
  maxMembers: number; // Based on subscription tier

  // Settings
  requireApproval: boolean; // Require owner approval for team actions

  // Metadata
  createdAt: string;
  lastModified: string;
}
export const mockTeams: Team[] = [{
  id: 'team1',
  promoterId: 'u2',
  name: 'Velvet Lounge Team',
  members: [{
    id: 'tm1',
    teamId: 'team1',
    userId: 'u2',
    name: 'Sarah Jenkins',
    email: 'sarah@velvetlounge.com',
    avatar: 'https://i.pravatar.cc/150?img=5',
    role: 'owner',
    status: 'active',
    joinedAt: '2023-01-01T10:00:00Z',
    lastActive: '2023-11-20T14:30:00Z',
    openingsPosted: 45,
    applicationsReviewed: 230,
    messagesHandled: 180
  }, {
    id: 'tm2',
    teamId: 'team1',
    userId: 'u5',
    name: 'Mike Rodriguez',
    email: 'mike@velvetlounge.com',
    avatar: 'https://i.pravatar.cc/150?img=12',
    role: 'admin',
    status: 'active',
    joinedAt: '2023-03-15T10:00:00Z',
    lastActive: '2023-11-20T10:15:00Z',
    openingsPosted: 28,
    applicationsReviewed: 145,
    messagesHandled: 92
  }, {
    id: 'tm3',
    teamId: 'team1',
    userId: 'u6',
    name: 'Emily Chen',
    email: 'emily@velvetlounge.com',
    avatar: 'https://i.pravatar.cc/150?img=9',
    role: 'editor',
    status: 'active',
    joinedAt: '2023-06-01T10:00:00Z',
    lastActive: '2023-11-19T16:45:00Z',
    openingsPosted: 12,
    applicationsReviewed: 67,
    messagesHandled: 45
  }, {
    id: 'tm4',
    teamId: 'team1',
    userId: 'u7',
    name: 'David Park',
    email: 'david@velvetlounge.com',
    role: 'viewer',
    status: 'invited',
    invitedAt: '2023-11-18T09:00:00Z',
    openingsPosted: 0,
    applicationsReviewed: 0,
    messagesHandled: 0
  }],
  maxMembers: 5,
  requireApproval: false,
  createdAt: '2023-01-01T10:00:00Z',
  lastModified: '2023-11-18T09:00:00Z'
}];
export function getTeamForPromoter(promoterId: string): Team | undefined {
  return mockTeams.find(t => t.promoterId === promoterId);
}
export function getTeamMember(teamId: string, userId: string): TeamMember | undefined {
  const team = mockTeams.find(t => t.id === teamId);
  return team?.members.find(m => m.userId === userId);
}
export function getPermissions(role: TeamRole, customPermissions?: Partial<TeamPermissions>): TeamPermissions {
  return {
    ...rolePermissions[role],
    ...customPermissions
  };
}
export function canPerformAction(member: TeamMember, action: keyof TeamPermissions): boolean {
  const permissions = getPermissions(member.role, member.customPermissions);
  return permissions[action];
}
export function getActiveMembers(teamId: string): TeamMember[] {
  const team = mockTeams.find(t => t.id === teamId);
  return team?.members.filter(m => m.status === 'active') || [];
}
export function getPendingInvites(teamId: string): TeamMember[] {
  const team = mockTeams.find(t => t.id === teamId);
  return team?.members.filter(m => m.status === 'invited') || [];
}