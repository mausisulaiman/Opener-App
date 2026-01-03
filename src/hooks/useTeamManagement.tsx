import React, { useCallback, useState } from 'react';
import { mockTeams, Team, TeamMember, TeamRole, getTeamForPromoter, getTeamMember, getPermissions, canPerformAction, getActiveMembers, getPendingInvites } from '../data/mockTeamMembers';
export function useTeamManagement() {
  const [teams, setTeams] = useState<Team[]>(mockTeams);
  const getTeam = useCallback((promoterId: string) => {
    return teams.find(t => t.promoterId === promoterId);
  }, [teams]);
  const getMember = useCallback((teamId: string, userId: string) => {
    const team = teams.find(t => t.id === teamId);
    return team?.members.find(m => m.userId === userId);
  }, [teams]);
  const getActiveMembersForTeam = useCallback((teamId: string) => {
    const team = teams.find(t => t.id === teamId);
    return team?.members.filter(m => m.status === 'active') || [];
  }, [teams]);
  const getPendingInvitesForTeam = useCallback((teamId: string) => {
    const team = teams.find(t => t.id === teamId);
    return team?.members.filter(m => m.status === 'invited') || [];
  }, [teams]);
  const inviteMember = useCallback((teamId: string, email: string, name: string, role: TeamRole) => {
    const newMember: TeamMember = {
      id: `tm${Date.now()}`,
      teamId,
      userId: `temp_${Date.now()}`,
      name,
      email,
      role,
      status: 'invited',
      invitedAt: new Date().toISOString(),
      openingsPosted: 0,
      applicationsReviewed: 0,
      messagesHandled: 0
    };
    setTeams(prev => prev.map(t => t.id === teamId ? {
      ...t,
      members: [...t.members, newMember],
      lastModified: new Date().toISOString()
    } : t));
    return newMember;
  }, []);
  const acceptInvite = useCallback((teamId: string, memberId: string, userId: string) => {
    setTeams(prev => prev.map(t => t.id === teamId ? {
      ...t,
      members: t.members.map(m => m.id === memberId ? {
        ...m,
        userId,
        status: 'active',
        joinedAt: new Date().toISOString()
      } : m),
      lastModified: new Date().toISOString()
    } : t));
  }, []);
  const removeMember = useCallback((teamId: string, memberId: string) => {
    setTeams(prev => prev.map(t => t.id === teamId ? {
      ...t,
      members: t.members.filter(m => m.id !== memberId),
      lastModified: new Date().toISOString()
    } : t));
  }, []);
  const updateMemberRole = useCallback((teamId: string, memberId: string, role: TeamRole) => {
    setTeams(prev => prev.map(t => t.id === teamId ? {
      ...t,
      members: t.members.map(m => m.id === memberId ? {
        ...m,
        role
      } : m),
      lastModified: new Date().toISOString()
    } : t));
  }, []);
  const updateMemberActivity = useCallback((teamId: string, memberId: string, activity: {
    openingsPosted?: number;
    applicationsReviewed?: number;
    messagesHandled?: number;
  }) => {
    setTeams(prev => prev.map(t => t.id === teamId ? {
      ...t,
      members: t.members.map(m => m.id === memberId ? {
        ...m,
        openingsPosted: m.openingsPosted + (activity.openingsPosted || 0),
        applicationsReviewed: m.applicationsReviewed + (activity.applicationsReviewed || 0),
        messagesHandled: m.messagesHandled + (activity.messagesHandled || 0),
        lastActive: new Date().toISOString()
      } : m)
    } : t));
  }, []);
  const checkPermission = useCallback((member: TeamMember, action: keyof ReturnType<typeof getPermissions>) => {
    return canPerformAction(member, action);
  }, []);
  return {
    teams,
    getTeam,
    getMember,
    getActiveMembersForTeam,
    getPendingInvitesForTeam,
    inviteMember,
    acceptInvite,
    removeMember,
    updateMemberRole,
    updateMemberActivity,
    checkPermission
  };
}