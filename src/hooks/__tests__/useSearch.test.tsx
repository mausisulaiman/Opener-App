import React from 'react';
/**
 * useSearch Hook Tests
 *
 * Example hook testing with React Testing Library
 */
import { renderHook, act, waitFor } from '@testing-library/react';
import { useSearch } from '../useSearch';
import { mockLocalStorage } from '../../utils/testHelpers';
describe('useSearch', () => {
  beforeEach(() => {
    mockLocalStorage.clear();
  });
  describe('Query Management', () => {
    it('initializes with empty query', () => {
      const {
        result
      } = renderHook(() => useSearch());
      expect(result.current.query).toBe('');
    });
    it('updates query', () => {
      const {
        result
      } = renderHook(() => useSearch());
      act(() => {
        result.current.setQuery('indie rock');
      });
      expect(result.current.query).toBe('indie rock');
    });
  });
  describe('Search History', () => {
    it('loads history from localStorage', () => {
      mockLocalStorage.setItem('opener_search_history', JSON.stringify(['previous search']));
      const {
        result
      } = renderHook(() => useSearch());
      expect(result.current.history).toContain('previous search');
    });
    it('saves search to history', async () => {
      const {
        result
      } = renderHook(() => useSearch());
      act(() => {
        result.current.setQuery('indie rock');
      });
      await act(async () => {
        await result.current.search();
      });
      expect(result.current.history).toContain('indie rock');
    });
    it('removes duplicates from history', async () => {
      const {
        result
      } = renderHook(() => useSearch());
      // Search twice
      act(() => {
        result.current.setQuery('indie rock');
      });
      await act(async () => {
        await result.current.search();
      });
      act(() => {
        result.current.setQuery('indie rock');
      });
      await act(async () => {
        await result.current.search();
      });
      const count = result.current.history.filter(q => q === 'indie rock').length;
      expect(count).toBe(1);
    });
    it('limits history to 10 items', async () => {
      const {
        result
      } = renderHook(() => useSearch());
      // Add 15 searches
      for (let i = 0; i < 15; i++) {
        act(() => {
          result.current.setQuery(`search ${i}`);
        });
        await act(async () => {
          await result.current.search();
        });
      }
      expect(result.current.history.length).toBe(10);
    });
    it('clears history', () => {
      mockLocalStorage.setItem('opener_search_history', JSON.stringify(['search 1', 'search 2']));
      const {
        result
      } = renderHook(() => useSearch());
      act(() => {
        result.current.clearHistory();
      });
      expect(result.current.history).toEqual([]);
      expect(mockLocalStorage.getItem('opener_search_history')).toBeNull();
    });
    it('removes item from history', () => {
      mockLocalStorage.setItem('opener_search_history', JSON.stringify(['search 1', 'search 2', 'search 3']));
      const {
        result
      } = renderHook(() => useSearch());
      act(() => {
        result.current.removeFromHistory('search 2');
      });
      expect(result.current.history).toEqual(['search 1', 'search 3']);
    });
  });
  describe('Filters', () => {
    it('applies filter', () => {
      const {
        result
      } = renderHook(() => useSearch());
      act(() => {
        result.current.applyFilter('genre', 'indie rock');
      });
      expect(result.current.filters).toEqual({
        genre: 'indie rock'
      });
    });
    it('applies multiple filters', () => {
      const {
        result
      } = renderHook(() => useSearch());
      act(() => {
        result.current.applyFilter('genre', 'indie rock');
        result.current.applyFilter('location', 'San Francisco');
      });
      expect(result.current.filters).toEqual({
        genre: 'indie rock',
        location: 'San Francisco'
      });
    });
    it('removes filter', () => {
      const {
        result
      } = renderHook(() => useSearch());
      act(() => {
        result.current.applyFilter('genre', 'indie rock');
        result.current.applyFilter('location', 'San Francisco');
      });
      act(() => {
        result.current.removeFilter('genre');
      });
      expect(result.current.filters).toEqual({
        location: 'San Francisco'
      });
    });
    it('clears all filters', () => {
      const {
        result
      } = renderHook(() => useSearch());
      act(() => {
        result.current.applyFilter('genre', 'indie rock');
        result.current.applyFilter('location', 'San Francisco');
      });
      act(() => {
        result.current.clearFilters();
      });
      expect(result.current.filters).toEqual({});
    });
  });
  describe('Search Execution', () => {
    it('sets loading state during search', async () => {
      const {
        result
      } = renderHook(() => useSearch());
      act(() => {
        result.current.setQuery('indie rock');
      });
      let loadingDuringSearch = false;
      act(() => {
        result.current.search();
        loadingDuringSearch = result.current.loading;
      });
      expect(loadingDuringSearch).toBe(true);
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });
    });
    it('returns results after search', async () => {
      const {
        result
      } = renderHook(() => useSearch());
      act(() => {
        result.current.setQuery('indie rock');
      });
      await act(async () => {
        await result.current.search();
      });
      await waitFor(() => {
        expect(result.current.results.length).toBeGreaterThan(0);
      });
    });
    it('does not search with empty query', async () => {
      const {
        result
      } = renderHook(() => useSearch());
      await act(async () => {
        await result.current.search();
      });
      expect(result.current.results).toEqual([]);
    });
  });
  describe('Suggestions', () => {
    it('fetches suggestions for query', async () => {
      const {
        result
      } = renderHook(() => useSearch());
      act(() => {
        result.current.setQuery('indie');
      });
      await waitFor(() => {
        expect(result.current.suggestions.length).toBeGreaterThan(0);
      });
    });
    it('shows recent searches when query is empty', () => {
      mockLocalStorage.setItem('opener_search_history', JSON.stringify(['search 1', 'search 2']));
      const {
        result
      } = renderHook(() => useSearch());
      expect(result.current.suggestions.length).toBeGreaterThan(0);
      expect(result.current.suggestions[0].type).toBe('recent');
    });
  });
  describe('Error Handling', () => {
    it('handles search errors gracefully', async () => {
      const {
        result
      } = renderHook(() => useSearch());
      act(() => {
        result.current.setQuery('indie rock');
      });
      // Mock search to fail
      global.fetch = jest.fn(() => Promise.reject(new Error('Network error')));
      await act(async () => {
        await result.current.search();
      });
      await waitFor(() => {
        expect(result.current.error).toBeTruthy();
      });
    });
  });
});