/**
 * React Query Configuration
 *
 * Centralized data fetching, caching, and synchronization
 */

import { QueryClient, QueryCache, MutationCache } from '@tanstack/react-query';
import { logError } from '../utils/errorLogging';
import { useStore } from '../store/useStore';

/**
 * Global error handler for queries
 */
function handleQueryError(error: unknown) {
  logError(error as Error, {
    component: 'ReactQuery',
    action: 'query_error'
  });

  // Show user-friendly notification
  useStore.getState().addNotification({
    type: 'error',
    message: 'Failed to fetch data. Please try again.'
  });
}

/**
 * Global error handler for mutations
 */
function handleMutationError(error: unknown) {
  logError(error as Error, {
    component: 'ReactQuery',
    action: 'mutation_error'
  });
  useStore.getState().addNotification({
    type: 'error',
    message: 'Failed to save changes. Please try again.'
  });
}

/**
 * Query client with optimized defaults
 */
export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: handleQueryError
  }),
  mutationCache: new MutationCache({
    onError: handleMutationError
  }),
  defaultOptions: {
    queries: {
      // Stale time: 5 minutes
      staleTime: 5 * 60 * 1000,
      // Cache time: 10 minutes
      gcTime: 10 * 60 * 1000,
      // Retry failed requests
      retry: 2,
      retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
      // Refetch on window focus
      refetchOnWindowFocus: true,
      // Refetch on reconnect
      refetchOnReconnect: true,
      // Don't refetch on mount if data is fresh
      refetchOnMount: false
    },
    mutations: {
      // Retry failed mutations once
      retry: 1,
      retryDelay: 1000
    }
  }
});

/**
 * Query keys factory for consistent cache management
 */
export const queryKeys = {
  // Openings
  openings: {
    all: ['openings'] as const,
    lists: () => [...queryKeys.openings.all, 'list'] as const,
    list: (filters: Record<string, any>) => [...queryKeys.openings.lists(), filters] as const,
    details: () => [...queryKeys.openings.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.openings.details(), id] as const
  },
  // Applications
  applications: {
    all: ['applications'] as const,
    lists: () => [...queryKeys.applications.all, 'list'] as const,
    list: (filters: Record<string, any>) => [...queryKeys.applications.lists(), filters] as const,
    details: () => [...queryKeys.applications.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.applications.details(), id] as const
  },
  // Users
  users: {
    all: ['users'] as const,
    me: () => [...queryKeys.users.all, 'me'] as const,
    details: () => [...queryKeys.users.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.users.details(), id] as const
  },
  // Messages
  messages: {
    all: ['messages'] as const,
    lists: () => [...queryKeys.messages.all, 'list'] as const,
    list: (filters: Record<string, any>) => [...queryKeys.messages.lists(), filters] as const,
    thread: (threadId: string) => [...queryKeys.messages.all, 'thread', threadId] as const
  },
  // Notifications
  notifications: {
    all: ['notifications'] as const,
    unread: () => [...queryKeys.notifications.all, 'unread'] as const
  }
};

/**
 * Prefetch helper
 */
export async function prefetchQuery<T>(queryKey: readonly unknown[], queryFn: () => Promise<T>) {
  await queryClient.prefetchQuery({
    queryKey,
    queryFn
  });
}

/**
 * Invalidate queries helper
 */
export function invalidateQueries(queryKey: readonly unknown[]) {
  return queryClient.invalidateQueries({
    queryKey
  });
}

/**
 * Set query data helper
 */
export function setQueryData<T>(queryKey: readonly unknown[], data: T) {
  queryClient.setQueryData(queryKey, data);
}

/**
 * Get query data helper
 */
export function getQueryData<T>(queryKey: readonly unknown[]): T | undefined {
  return queryClient.getQueryData(queryKey);
}