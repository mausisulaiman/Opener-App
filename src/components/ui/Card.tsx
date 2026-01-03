import React from 'react';
interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}
export function Card({
  children,
  className = '',
  onClick
}: CardProps) {
  return <div className={`bg-white dark:bg-gray-800 rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-elegant overflow-hidden ${onClick ? 'cursor-pointer hover:shadow-premium hover:border-gray-300/70 dark:hover:border-gray-600/70 transition-all duration-300' : ''} ${className}`} onClick={onClick}>
      {children}
    </div>;
}