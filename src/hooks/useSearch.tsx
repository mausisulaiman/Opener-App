import React, { useCallback, useEffect, useState, useRef } from 'react';
export interface SearchSuggestion {
  id: string;
  text: string;
  type: 'recent' | 'popular' | 'suggestion';
  category?: string;
  count?: number;
}
export interface SearchFilter {
  id: string;
  label: string;
  value: any;
  type: 'select' | 'range' | 'date' | 'checkbox';
  options?: {
    label: string;
    value: any;
  }[];
}
export interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: string;
  relevance: number;
  metadata?: Record<string, any>;
}
const SEARCH_HISTORY_KEY = 'opener_search_history';
const MAX_HISTORY_ITEMS = 10;
/**
 * Advanced Search Hook
 *
 * Provides search functionality with history, suggestions, and filters
 */
export function useSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const debounceTimeout = useRef<NodeJS.Timeout>();
  /**
   * Load search history from localStorage
   */
  useEffect(() => {
    const stored = localStorage.getItem(SEARCH_HISTORY_KEY);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse search history:', e);
      }
    }
  }, []);
  /**
   * Save search to history
   */
  const saveToHistory = useCallback((searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setHistory(prev => {
      // Remove duplicates and add to front
      const filtered = prev.filter(q => q !== searchQuery);
      const newHistory = [searchQuery, ...filtered].slice(0, MAX_HISTORY_ITEMS);
      // Save to localStorage
      localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(newHistory));
      return newHistory;
    });
  }, []);
  /**
   * Clear search history
   */
  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem(SEARCH_HISTORY_KEY);
  }, []);
  /**
   * Remove item from history
   */
  const removeFromHistory = useCallback((searchQuery: string) => {
    setHistory(prev => {
      const newHistory = prev.filter(q => q !== searchQuery);
      localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(newHistory));
      return newHistory;
    });
  }, []);
  /**
   * Fetch search suggestions
   */
  const fetchSuggestions = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      // Show recent searches when query is empty
      setSuggestions(history.slice(0, 5).map(q => ({
        id: q,
        text: q,
        type: 'recent' as const
      })));
      return;
    }
    try {
      // In production, this would call an API
      // Simulating suggestions
      const mockSuggestions: SearchSuggestion[] = [{
        id: '1',
        text: `${searchQuery} indie rock`,
        type: 'suggestion',
        category: 'Genre'
      }, {
        id: '2',
        text: `${searchQuery} in San Francisco`,
        type: 'suggestion',
        category: 'Location'
      }, {
        id: '3',
        text: `${searchQuery} this weekend`,
        type: 'suggestion',
        category: 'Date'
      }];
      setSuggestions(mockSuggestions);
    } catch (err) {
      console.error('Failed to fetch suggestions:', err);
    }
  }, [history]);
  /**
   * Perform search
   */
  const search = useCallback(async (searchQuery: string, searchFilters: Record<string, any> = {}) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      // In production, this would call an API
      // Simulating search results
      await new Promise(resolve => setTimeout(resolve, 500));
      const mockResults: SearchResult[] = [{
        id: '1',
        title: `Opening for ${searchQuery}`,
        description: 'Indie rock show at The Fillmore',
        type: 'opening',
        relevance: 0.95,
        metadata: {
          venue: 'The Fillmore',
          date: '2024-06-15',
          genre: 'Indie Rock'
        }
      }, {
        id: '2',
        title: `${searchQuery} Tour`,
        description: 'Multi-city tour looking for openers',
        type: 'opening',
        relevance: 0.87,
        metadata: {
          cities: ['SF', 'LA', 'Portland'],
          dates: '2024-07-01 to 2024-07-15'
        }
      }];
      setResults(mockResults);
      saveToHistory(searchQuery);
    } catch (err) {
      setError('Search failed. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  }, [saveToHistory]);
  /**
   * Debounced search for autocomplete
   */
  const debouncedSearch = useCallback((searchQuery: string) => {
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
    debounceTimeout.current = setTimeout(() => {
      fetchSuggestions(searchQuery);
    }, 300);
  }, [fetchSuggestions]);
  /**
   * Handle query change
   */
  const handleQueryChange = useCallback((newQuery: string) => {
    setQuery(newQuery);
    debouncedSearch(newQuery);
  }, [debouncedSearch]);
  /**
   * Apply filter
   */
  const applyFilter = useCallback((filterId: string, value: any) => {
    setFilters(prev => ({
      ...prev,
      [filterId]: value
    }));
  }, []);
  /**
   * Remove filter
   */
  const removeFilter = useCallback((filterId: string) => {
    setFilters(prev => {
      const newFilters = {
        ...prev
      };
      delete newFilters[filterId];
      return newFilters;
    });
  }, []);
  /**
   * Clear all filters
   */
  const clearFilters = useCallback(() => {
    setFilters({});
  }, []);
  /**
   * Execute search with current query and filters
   */
  const executeSearch = useCallback(() => {
    search(query, filters);
  }, [query, filters, search]);
  /**
   * Cleanup
   */
  useEffect(() => {
    return () => {
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
    };
  }, []);
  return {
    query,
    results,
    suggestions,
    history,
    filters,
    loading,
    error,
    setQuery: handleQueryChange,
    search: executeSearch,
    saveToHistory,
    clearHistory,
    removeFromHistory,
    applyFilter,
    removeFilter,
    clearFilters
  };
}
/**
 * Hook for search autocomplete
 */
export function useSearchAutocomplete() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isOpen, setIsOpen] = useState(false);
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!isOpen) return;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => prev < suggestions.length - 1 ? prev + 1 : prev);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          setQuery(suggestions[selectedIndex].text);
          setIsOpen(false);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        break;
    }
  }, [isOpen, selectedIndex, suggestions]);
  const selectSuggestion = useCallback((suggestion: SearchSuggestion) => {
    setQuery(suggestion.text);
    setIsOpen(false);
    setSelectedIndex(-1);
  }, []);
  return {
    query,
    setQuery,
    suggestions,
    setSuggestions,
    selectedIndex,
    isOpen,
    setIsOpen,
    handleKeyDown,
    selectSuggestion
  };
}