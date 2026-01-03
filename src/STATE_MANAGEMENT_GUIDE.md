
# State Management & Data Caching Guide

## 📚 Overview

Comprehensive guide for state management with Zustand and data caching with React Query + IndexedDB.

---

## 🏪 State Management (Zustand)

### Why Zustand?

- ✅ **Lightweight** - Only 1KB gzipped
- ✅ **Simple API** - No boilerplate
- ✅ **TypeScript First** - Full type safety
- ✅ **No Context** - Direct store access
- ✅ **Middleware** - Persist, Immer, DevTools

### Installation

```bash
npm install zustand immer
```

---

## 🎯 Basic Usage

### Creating a Store

```typescript
import { create } from 'zustand'

interface BearStore {
  bears: number
  increasePopulation: () => void
  removeAllBears: () => void
}

export const useBearStore = create<BearStore>((set) => ({
  bears: 0,
  increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),
  removeAllBears: () => set({ bears: 0 }),
}))
```

### Using the Store

```typescript
function BearCounter() {
  const bears = useBearStore((state) => state.bears)
  return <h1>{bears} bears around here...</h1>
}

function Controls() {
  const increasePopulation = useBearStore((state) => state.increasePopulation)
  return <button onClick={increasePopulation}>Add bear</button>
}
```

---

## 🔧 Advanced Features

### Immer Middleware (Immutable Updates)

```typescript
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

export const useStore = create<State>()(
  immer((set) => ({
    user: null,
    updateUser: (updates) =>
      set((state) => {
        // Direct mutation with Immer
        if (state.user) {
          state.user.name = updates.name
        }
      }),
  }))
)
```

### Persist Middleware (LocalStorage)

```typescript
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useStore = create<State>()(
  persist(
    (set) => ({
      user: null,
      login: (user) => set({ user }),
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user }), // Only persist user
    }
  )
)
```

### Selectors (Optimized Re-renders)

```typescript
// ❌ Bad - Re-renders on any state change
const { user, theme, language } = useStore()

// ✅ Good - Only re-renders when user changes
const user = useStore((state) => state.user)

// ✅ Better - Custom selector
const useUser = () => useStore((state) => state.user)
```

---

## 📊 React Query (Data Caching)

### Why React Query?

- ✅ **Automatic Caching** - Smart cache management
- ✅ **Background Refetching** - Keep data fresh
- ✅ **Optimistic Updates** - Instant UI feedback
- ✅ **Infinite Queries** - Pagination made easy
- ✅ **DevTools** - Debug queries visually

### Installation

```bash
npm install @tanstack/react-query @tanstack/react-query-devtools
```

---

## 🚀 React Query Setup

### Provider Setup

```typescript
// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { queryClient } from './lib/queryClient'

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <YourApp />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}
```

### Basic Query

```typescript
import { useQuery } from '@tanstack/react-query'

function Openings() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['openings'],
    queryFn: async () => {
      const response = await fetch('/api/openings')
      return response.json()
    },
  })

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return (
    <div>
      {data.map((opening) => (
        <div key={opening.id}>{opening.title}</div>
      ))}
    </div>
  )
}
```

### Query with Parameters

```typescript
function Opening({ id }: { id: string }) {
  const { data } = useQuery({
    queryKey: ['opening', id],
    queryFn: async () => {
      const response = await fetch(`/api/openings/${id}`)
      return response.json()
    },
    enabled: !!id, // Only run if id exists
  })

  return <div>{data?.title}</div>
}
```

---

## 🎨 Optimistic Updates

### Basic Optimistic Update

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query'

function useUpdateOpening() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await fetch(`/api/openings/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      })
      return response.json()
    },

    // Optimistic update
    onMutate: async ({ id, data }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['openings'] })

      // Snapshot previous value
      const previous = queryClient.getQueryData(['openings'])

      // Optimistically update
      queryClient.setQueryData(['openings'], (old: any[]) =>
        old.map((opening) =>
          opening.id === id ? { ...opening, ...data } : opening
        )
      )

      return { previous }
    },

    // Rollback on error
    onError: (err, variables, context) => {
      queryClient.setQueryData(['openings'], context?.previous)
    },

    // Refetch after success or error
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['openings'] })
    },
  })
}
```

### Using Optimistic Hook

```typescript
function UpdateButton({ opening }) {
  const updateOpening = useUpdateOpening()

  const handleUpdate = () => {
    updateOpening.mutate({
      id: opening.id,
      data: { title: 'New Title' },
    })
  }

  return <button onClick={handleUpdate}>Update</button>
}
```

---

## 💾 IndexedDB Persistence

### Why IndexedDB?

- ✅ **Large Storage** - Gigabytes vs localStorage's 5-10MB
- ✅ **Structured Data** - Store complex objects
- ✅ **Offline First** - Works without network
- ✅ **Fast Queries** - Indexed searches
- ✅ **Async API** - Non-blocking

### Installation

```bash
npm install idb
```

### Basic Usage

```typescript
import { cache } from './lib/indexedDB'

// Save data
await cache.set('openings', data, 3600000) // 1 hour TTL

// Get data
const data = await cache.get('openings')

// Delete data
await cache.delete('openings')

// Clear all
await cache.clear()
```

### Drafts (Auto-save)

```typescript
import { drafts } from './lib/indexedDB'

// Save draft
await drafts.save('draft-1', 'opening', {
  title: 'My Opening',
  description: 'Work in progress...',
})

// Get draft
const draft = await drafts.get('draft-1')

// Get all drafts of type
const allDrafts = await drafts.getByType('opening')

// Delete draft
await drafts.delete('draft-1')
```

---

## 🔄 Combined: Query + IndexedDB

### Custom Hook

```typescript
import { useQuery } from '@tanstack/react-query'
import { cache } from '../lib/indexedDB'

function useOpeningsWithCache() {
  return useQuery({
    queryKey: ['openings'],
    queryFn: async () => {
      // Try cache first
      const cached = await cache.get('openings')
      if (cached) return cached

      // Fetch from API
      const response = await fetch('/api/openings')
      const data = await response.json()

      // Save to cache
      await cache.set('openings', data, 3600000)

      return data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}
```

### Usage

```typescript
function OpeningsList() {
  const { data, isLoading } = useOpeningsWithCache()

  // Data loads instantly from IndexedDB cache
  // Then refetches in background if stale

  return (
    <div>
      {data?.map((opening) => (
        <div key={opening.id}>{opening.title}</div>
      ))}
    </div>
  )
}
```

---

## 📖 Complete Examples

### Example 1: User Authentication

```typescript
// Store
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthStore {
  user: User | null
  login: (user: User) => void
  logout: () => void
}

export const useAuth = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    { name: 'auth-storage' }
  )
)

// Component
function LoginButton() {
  const { user, login, logout } = useAuth()

  if (user) {
    return <button onClick={logout}>Logout</button>
  }

  return <button onClick={() => login(mockUser)}>Login</button>
}
```

### Example 2: Favorite Openings

```typescript
// Query
function useFavorites() {
  return useQuery({
    queryKey: ['favorites'],
    queryFn: async () => {
      const response = await fetch('/api/favorites')
      return response.json()
    },
  })
}

// Mutation with optimistic update
function useToggleFavorite() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (openingId: string) => {
      const response = await fetch(`/api/favorites/${openingId}`, {
        method: 'POST',
      })
      return response.json()
    },

    onMutate: async (openingId) => {
      await queryClient.cancelQueries({ queryKey: ['favorites'] })

      const previous = queryClient.getQueryData(['favorites'])

      queryClient.setQueryData(['favorites'], (old: any[]) => [
        ...old,
        { id: openingId },
      ])

      return { previous }
    },

    onError: (err, variables, context) => {
      queryClient.setQueryData(['favorites'], context?.previous)
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] })
    },
  })
}

// Component
function FavoriteButton({ openingId }) {
  const toggleFavorite = useToggleFavorite()

  return (
    <button
      onClick={() => toggleFavorite.mutate(openingId)}
      disabled={toggleFavorite.isPending}
    >
      {toggleFavorite.isPending ? 'Saving...' : 'Favorite'}
    </button>
  )
}
```

### Example 3: Infinite Scroll

```typescript
function useInfiniteOpenings() {
  return useInfiniteQuery({
    queryKey: ['openings'],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await fetch(`/api/openings?page=${pageParam}`)
      return response.json()
    },
    getNextPageParam: (lastPage, pages) => {
      return lastPage.hasMore ? pages.length + 1 : undefined
    },
    initialPageParam: 1,
  })
}

function OpeningsList() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteOpenings()

  return (
    <div>
      {data?.pages.map((page) =>
        page.openings.map((opening) => (
          <div key={opening.id}>{opening.title}</div>
        ))
      )}

      {hasNextPage && (
        <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? 'Loading...' : 'Load More'}
        </button>
      )}
    </div>
  )
}
```

---

## 🎯 Best Practices

### 1. Use Selectors

```typescript
// ❌ Bad
const { user, theme, notifications } = useStore()

// ✅ Good
const user = useStore((state) => state.user)
```

### 2. Query Key Conventions

```typescript
// Consistent query keys
export const queryKeys = {
  openings: {
    all: ['openings'],
    list: (filters) => [...queryKeys.openings.all, 'list', filters],
    detail: (id) => [...queryKeys.openings.all, 'detail', id],
  },
}
```

### 3. Error Handling

```typescript
const { data, error } = useQuery({
  queryKey: ['openings'],
  queryFn: fetchOpenings,
  retry: 2,
  retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
})

if (error) {
  return <ErrorMessage error={error} />
}
```

### 4. Loading States

```typescript
const { data, isLoading, isFetching } = useQuery({
  queryKey: ['openings'],
  queryFn: fetchOpenings,
})

// isLoading: First load
// isFetching: Background refetch

return (
  <div>
    {isLoading && <Skeleton />}
    {data && <OpeningsList data={data} />}
    {isFetching && <RefreshIndicator />}
  </div>
)
```

---

## 🧪 Testing

### Testing Zustand

```typescript
import { renderHook, act } from '@testing-library/react'
import { useStore } from './useStore'

describe('useStore', () => {
  it('updates user', () => {
    const { result } = renderHook(() => useStore())

    act(() => {
      result.current.login(mockUser)
    })

    expect(result.current.user).toEqual(mockUser)
  })
})
```

### Testing React Query

```typescript
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return ({ children }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('useOpenings', () => {
  it('fetches openings', async () => {
    const { result } = renderHook(() => useOpenings(), {
      wrapper: createWrapper(),
    })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data).toBeDefined()
  })
})
```

---

## ✨ Summary

You now have:

1. ✅ **Zustand State Management** - Simple, powerful global state
2. ✅ **React Query Caching** - Smart data fetching and caching
3. ✅ **Optimistic Updates** - Instant UI feedback
4. ✅ **IndexedDB Persistence** - Offline-first data storage
5. ✅ **Combined Approach** - Best of both worlds

Your app is now **fast**, **responsive**, and **offline-capable**! 🚀
