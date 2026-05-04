/**
 * Enhanced Query Hook with IndexedDB Caching
 *
 * Combines React Query with IndexedDB for offline-first data access
 */

import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { cache } from '../lib/indexedDB';
import { useEffect } from 'react';
interface UseQueryWithCacheOptions<TData> extends Omit<UseQueryOptions<TData>, 'queryKey' | 'queryFn'> {
  queryKey: readonly unknown[];
  queryFn: () => Promise<TData>;
  cacheKey?: string;
  cacheTTL?: number;
  useIndexedDB?: boolean;
}

/**
 * Query hook with IndexedDB caching
 */
export function useQueryWithCache<TData = unknown>({
  queryKey,
  queryFn,
  cacheKey,
  cacheTTL = 3600000,
  // 1 hour default
  useIndexedDB = true,
  ...options
}: UseQueryWithCacheOptions<TData>) {
  const dbKey = cacheKey || queryKey.join('-');

  // Standard React Query
  const query = useQuery({
    queryKey,
    queryFn: async () => {
      // Try IndexedDB first if enabled
      if (useIndexedDB) {
        const cachedData = await cache.get<TData>(dbKey);
        if (cachedData) {
          return cachedData;
        }
      }

      // Fetch from API
      const data = await queryFn();

      // Save to IndexedDB
      if (useIndexedDB) {
        await cache.set(dbKey, data, cacheTTL);
      }
      return data;
    },
    ...options
  });

  // Sync to IndexedDB when data changes
  useEffect(() => {
    if (query.data && useIndexedDB) {
      cache.set(dbKey, query.data, cacheTTL);
    }
  }, [query.data, dbKey, cacheTTL, useIndexedDB]);
  return query;
}

/**
 * Example: Fetch openings with caching
 */
export function useOpenings(filters?: Record<string, any>) {
  return useQueryWithCache({
    queryKey: ['openings', filters],
    queryFn: async () => {
      const params = new URLSearchParams(filters);
      const response = await fetch(`/api/openings?${params}`);
      return response.json();
    },
    cacheKey: `openings-${JSON.stringify(filters)}`,
    cacheTTL: 5 * 60 * 1000,
    // 5 minutes
    staleTime: 2 * 60 * 1000 // 2 minutes
  });
}

/**
 * Example: Fetch single opening with caching
 */
export function useOpening(id: string) {
  return useQueryWithCache({
    queryKey: ['opening', id],
    queryFn: async () => {
      const response = await fetch(`/api/openings/${id}`);
      return response.json();
    },
    cacheKey: `opening-${id}`,
    enabled: !!id
  });
}

/**
 * Example: Fetch user applications with caching
 */
export function useApplications() {
  return useQueryWithCache({
    queryKey: ['applications'],
    queryFn: async () => {
      const response = await fetch('/api/applications');
      return response.json();
    },
    cacheKey: 'user-applications',
    cacheTTL: 10 * 60 * 1000 // 10 minutes
  });
}

/**
 * Example: Fetch messages with real-time updates
 */
export function useMessages(threadId: string) {
  return useQueryWithCache({
    queryKey: ['messages', threadId],
    queryFn: async () => {
      const response = await fetch(`/api/messages/${threadId}`);
      return response.json();
    },
    cacheKey: `messages-${threadId}`,
    cacheTTL: 1 * 60 * 1000,
    // 1 minute
    refetchInterval: 30000,
    // Refetch every 30 seconds
    enabled: !!threadId
  });
}