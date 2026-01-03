export type FollowableType = 'artist' | 'promoter' | 'venue';
export interface Follower {
  id: string;
  followerId: string;
  followerName: string;
  followerType: FollowableType;
  followingId: string;
  followingName: string;
  followingType: FollowableType;
  followedAt: string;

  // Mutual follow indicator
  isMutual?: boolean;
}
export interface FollowerStats {
  userId: string;
  followerCount: number;
  followingCount: number;
}
export const mockFollowers: Follower[] = [
// u1 (Arctic Monkeys Cover Band) follows
{
  id: 'f1',
  followerId: 'u1',
  followerName: 'Arctic Monkeys Cover Band',
  followerType: 'artist',
  followingId: 'u2',
  followingName: 'Sarah Jenkins',
  followingType: 'promoter',
  followedAt: '2023-09-15T10:00:00Z',
  isMutual: true
}, {
  id: 'f2',
  followerId: 'u1',
  followerName: 'Arctic Monkeys Cover Band',
  followerType: 'artist',
  followingId: 'u3',
  followingName: 'Red River Productions',
  followingType: 'promoter',
  followedAt: '2023-08-20T14:30:00Z',
  isMutual: true
}, {
  id: 'f3',
  followerId: 'u1',
  followerName: 'Arctic Monkeys Cover Band',
  followerType: 'artist',
  followingId: 'u4',
  followingName: 'The Pistols Tribute',
  followingType: 'artist',
  followedAt: '2023-10-05T09:15:00Z',
  isMutual: false
},
// u2 (Sarah Jenkins) follows
{
  id: 'f4',
  followerId: 'u2',
  followerName: 'Sarah Jenkins',
  followerType: 'promoter',
  followingId: 'u1',
  followingName: 'Arctic Monkeys Cover Band',
  followingType: 'artist',
  followedAt: '2023-09-16T11:00:00Z',
  isMutual: true
}, {
  id: 'f5',
  followerId: 'u2',
  followerName: 'Sarah Jenkins',
  followerType: 'promoter',
  followingId: 'u4',
  followingName: 'The Pistols Tribute',
  followingType: 'artist',
  followedAt: '2023-10-01T16:20:00Z',
  isMutual: false
},
// u3 (Red River Productions) follows
{
  id: 'f6',
  followerId: 'u3',
  followerName: 'Red River Productions',
  followerType: 'promoter',
  followingId: 'u1',
  followingName: 'Arctic Monkeys Cover Band',
  followingType: 'artist',
  followedAt: '2023-08-21T10:00:00Z',
  isMutual: true
},
// u4 (The Pistols Tribute) follows
{
  id: 'f7',
  followerId: 'u4',
  followerName: 'The Pistols Tribute',
  followerType: 'artist',
  followingId: 'u2',
  followingName: 'Sarah Jenkins',
  followingType: 'promoter',
  followedAt: '2023-09-10T13:45:00Z',
  isMutual: true
}];
export function getFollowers(userId: string): Follower[] {
  return mockFollowers.filter(f => f.followingId === userId);
}
export function getFollowing(userId: string): Follower[] {
  return mockFollowers.filter(f => f.followerId === userId);
}
export function getFollowerStats(userId: string): FollowerStats {
  return {
    userId,
    followerCount: getFollowers(userId).length,
    followingCount: getFollowing(userId).length
  };
}
export function isFollowing(followerId: string, followingId: string): boolean {
  return mockFollowers.some(f => f.followerId === followerId && f.followingId === followingId);
}
export function isMutualFollow(userId1: string, userId2: string): boolean {
  const user1FollowsUser2 = isFollowing(userId1, userId2);
  const user2FollowsUser1 = isFollowing(userId2, userId1);
  return user1FollowsUser2 && user2FollowsUser1;
}