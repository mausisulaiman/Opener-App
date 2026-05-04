import React, { useCallback, useState } from 'react';
import { mockFollowers, Follower, getFollowers, getFollowing, getFollowerStats, isFollowing, isMutualFollow } from '../data/mockFollowers';
export function useFollowers() {
  const [followers, setFollowers] = useState<Follower[]>(mockFollowers);
  const getFollowersForUser = useCallback((userId: string) => {
    return followers.filter(f => f.followingId === userId);
  }, [followers]);
  const getFollowingForUser = useCallback((userId: string) => {
    return followers.filter(f => f.followerId === userId);
  }, [followers]);
  const getStats = useCallback((userId: string) => {
    return {
      userId,
      followerCount: getFollowersForUser(userId).length,
      followingCount: getFollowingForUser(userId).length
    };
  }, [getFollowersForUser, getFollowingForUser]);
  const checkIsFollowing = useCallback((followerId: string, followingId: string) => {
    return followers.some(f => f.followerId === followerId && f.followingId === followingId);
  }, [followers]);
  const checkIsMutual = useCallback((userId1: string, userId2: string) => {
    const user1FollowsUser2 = checkIsFollowing(userId1, userId2);
    const user2FollowsUser1 = checkIsFollowing(userId2, userId1);
    return user1FollowsUser2 && user2FollowsUser1;
  }, [checkIsFollowing]);
  const follow = useCallback((followerId: string, followerName: string, followerType: 'artist' | 'promoter' | 'venue', followingId: string, followingName: string, followingType: 'artist' | 'promoter' | 'venue') => {
    const newFollow: Follower = {
      id: `f${Date.now()}`,
      followerId,
      followerName,
      followerType,
      followingId,
      followingName,
      followingType,
      followedAt: new Date().toISOString(),
      isMutual: checkIsFollowing(followingId, followerId)
    };
    setFollowers(prev => {
      // Update mutual status for existing follow if it exists
      const updated = prev.map(f => {
        if (f.followerId === followingId && f.followingId === followerId) {
          return {
            ...f,
            isMutual: true
          };
        }
        return f;
      });
      return [...updated, newFollow];
    });
  }, [checkIsFollowing]);
  const unfollow = useCallback((followerId: string, followingId: string) => {
    setFollowers(prev => {
      // Remove the follow relationship
      const filtered = prev.filter(f => !(f.followerId === followerId && f.followingId === followingId));
      // Update mutual status for the reverse follow if it exists
      return filtered.map(f => {
        if (f.followerId === followingId && f.followingId === followerId) {
          return {
            ...f,
            isMutual: false
          };
        }
        return f;
      });
    });
  }, []);
  return {
    followers,
    getFollowersForUser,
    getFollowingForUser,
    getStats,
    checkIsFollowing,
    checkIsMutual,
    follow,
    unfollow
  };
}