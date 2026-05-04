import React from 'react';
import { UserPlus, UserCheck, Users } from 'lucide-react';
import { Button } from './ui/Button';
interface FollowButtonProps {
  isFollowing: boolean;
  isMutual: boolean;
  onFollow: () => void;
  onUnfollow: () => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outline';
}
export function FollowButton({
  isFollowing,
  isMutual,
  onFollow,
  onUnfollow,
  size = 'md',
  variant = 'default'
}: FollowButtonProps) {
  if (isFollowing) {
    return <Button variant="outline" size={size} onClick={onUnfollow} className="group relative">
        <span className="flex items-center group-hover:hidden">
          {isMutual ? <>
              <Users className="w-4 h-4 mr-2" />
              Mutual
            </> : <>
              <UserCheck className="w-4 h-4 mr-2" />
              Following
            </>}
        </span>
        <span className="hidden items-center group-hover:flex text-red-600 dark:text-red-400">
          Unfollow
        </span>
      </Button>;
  }
  return <Button variant={variant} size={size} onClick={onFollow}>
      <UserPlus className="w-4 h-4 mr-2" />
      Follow
    </Button>;
}