/**
 * Optimistic Updates Hook
 *
 * Provides optimistic UI updates for better user experience
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useStore } from '../store/useStore';
interface OptimisticMutationOptions<TData, TVariables> {
  mutationFn: (variables: TVariables) => Promise<TData>;
  queryKey: readonly unknown[];
  updateFn: (oldData: any, variables: TVariables) => any;
  successMessage?: string;
  errorMessage?: string;
  onSuccess?: (data: TData) => void;
  onError?: (error: Error) => void;
}

/**
 * Hook for mutations with optimistic updates
 */
export function useOptimisticMutation<TData = unknown, TVariables = unknown>({
  mutationFn,
  queryKey,
  updateFn,
  successMessage,
  errorMessage,
  onSuccess,
  onError
}: OptimisticMutationOptions<TData, TVariables>) {
  const queryClient = useQueryClient();
  const {
    addNotification
  } = useStore();
  return useMutation({
    mutationFn,
    // Optimistic update
    onMutate: async variables => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({
        queryKey
      });

      // Snapshot previous value
      const previousData = queryClient.getQueryData(queryKey);

      // Optimistically update cache
      queryClient.setQueryData(queryKey, (old: any) => updateFn(old, variables));

      // Return context with snapshot
      return {
        previousData
      };
    },
    // On success
    onSuccess: data => {
      if (successMessage) {
        addNotification({
          type: 'success',
          message: successMessage
        });
      }
      onSuccess?.(data);
    },
    // On error, rollback
    onError: (error, variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(queryKey, context.previousData);
      }
      if (errorMessage) {
        addNotification({
          type: 'error',
          message: errorMessage
        });
      }
      onError?.(error as Error);
    },
    // Always refetch after error or success
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey
      });
    }
  });
}

/**
 * Example usage for updating an opening
 */
export function useUpdateOpening() {
  return useOptimisticMutation({
    mutationFn: async ({
      id,
      data
    }: {
      id: string;
      data: any;
    }) => {
      const response = await fetch(`/api/openings/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      return response.json();
    },
    queryKey: ['openings'],
    updateFn: (oldData: any[], {
      id,
      data
    }) => {
      return oldData.map(opening => opening.id === id ? {
        ...opening,
        ...data
      } : opening);
    },
    successMessage: 'Opening updated successfully',
    errorMessage: 'Failed to update opening'
  });
}

/**
 * Example usage for creating an application
 */
export function useCreateApplication() {
  return useOptimisticMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      return response.json();
    },
    queryKey: ['applications'],
    updateFn: (oldData: any[], newApplication) => {
      // Add optimistic application with temporary ID
      return [...oldData, {
        ...newApplication,
        id: `temp-${Date.now()}`,
        status: 'pending',
        createdAt: new Date().toISOString()
      }];
    },
    successMessage: 'Application submitted successfully',
    errorMessage: 'Failed to submit application'
  });
}

/**
 * Example usage for deleting an item
 */
export function useDeleteOpening() {
  return useOptimisticMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/openings/${id}`, {
        method: 'DELETE'
      });
      return response.json();
    },
    queryKey: ['openings'],
    updateFn: (oldData: any[], id: string) => {
      return oldData.filter(opening => opening.id !== id);
    },
    successMessage: 'Opening deleted successfully',
    errorMessage: 'Failed to delete opening'
  });
}

/**
 * Example usage for toggling a favorite
 */
export function useToggleFavorite() {
  return useOptimisticMutation({
    mutationFn: async ({
      id,
      isFavorite
    }: {
      id: string;
      isFavorite: boolean;
    }) => {
      const response = await fetch(`/api/openings/${id}/favorite`, {
        method: isFavorite ? 'DELETE' : 'POST'
      });
      return response.json();
    },
    queryKey: ['openings'],
    updateFn: (oldData: any[], {
      id,
      isFavorite
    }) => {
      return oldData.map(opening => opening.id === id ? {
        ...opening,
        isFavorite: !isFavorite
      } : opening);
    }
  });
}