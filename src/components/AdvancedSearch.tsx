import React, { useState } from 'react';
import { Search, X, Clock, TrendingUp, Filter, ChevronDown } from 'lucide-react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { useSearch, useSearchAutocomplete, SearchSuggestion } from '../hooks/useSearch';
export function AdvancedSearch() {
  const {
    query,
    results,
    suggestions,
    history,
    filters,
    loading,
    setQuery,
    search,
    clearHistory,
    removeFromHistory,
    applyFilter,
    removeFilter,
    clearFilters
  } = useSearch();
  const {
    selectedIndex,
    isOpen,
    setIsOpen,
    handleKeyDown,
    selectSuggestion
  } = useSearchAutocomplete();
  const [showFilters, setShowFilters] = useState(false);
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    search();
    setIsOpen(false);
  };
  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    selectSuggestion(suggestion);
    setQuery(suggestion.text);
    search();
  };
  return <div className="space-y-6">
      {/* Search Input */}
      <Card className="p-6">
        <form onSubmit={handleSearch} className="relative">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" value={query} onChange={e => {
            setQuery(e.target.value);
            setIsOpen(true);
          }} onKeyDown={handleKeyDown} onFocus={() => setIsOpen(true)} placeholder="Search openings, artists, venues..." className="w-full pl-12 pr-12 py-4 text-lg border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
            {query && <button type="button" onClick={() => {
            setQuery('');
            setIsOpen(false);
          }} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                <X className="w-5 h-5" />
              </button>}
          </div>

          {/* Suggestions Dropdown */}
          {isOpen && (query || history.length > 0) && <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl z-50 max-h-96 overflow-y-auto">
              {/* Recent Searches */}
              {!query && history.length > 0 && <div className="p-2">
                  <div className="flex items-center justify-between px-3 py-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                      <Clock className="w-4 h-4" />
                      Recent Searches
                    </div>
                    <button onClick={clearHistory} className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">
                      Clear
                    </button>
                  </div>
                  {history.map((item, index) => <button key={item} onClick={() => {
              setQuery(item);
              search();
              setIsOpen(false);
            }} className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left hover:bg-gray-100 dark:hover:bg-gray-700 ${selectedIndex === index ? 'bg-gray-100 dark:bg-gray-700' : ''}`}>
                      <span className="text-gray-900 dark:text-white">
                        {item}
                      </span>
                      <button onClick={e => {
                e.stopPropagation();
                removeFromHistory(item);
              }} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                        <X className="w-4 h-4" />
                      </button>
                    </button>)}
                </div>}

              {/* Suggestions */}
              {query && suggestions.length > 0 && <div className="p-2">
                  <div className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                    <TrendingUp className="w-4 h-4" />
                    Suggestions
                  </div>
                  {suggestions.map((suggestion, index) => <button key={suggestion.id} onClick={() => handleSuggestionClick(suggestion)} className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left hover:bg-gray-100 dark:hover:bg-gray-700 ${selectedIndex === index ? 'bg-gray-100 dark:bg-gray-700' : ''}`}>
                      <div className="flex items-center gap-3">
                        <Search className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-900 dark:text-white">
                            {suggestion.text}
                          </p>
                          {suggestion.category && <p className="text-xs text-gray-500 dark:text-gray-400">
                              {suggestion.category}
                            </p>}
                        </div>
                      </div>
                      {suggestion.count && <span className="text-xs text-gray-500 dark:text-gray-400">
                          {suggestion.count} results
                        </span>}
                    </button>)}
                </div>}
            </div>}
        </form>

        {/* Filters Toggle */}
        <div className="flex items-center justify-between mt-4">
          <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
            <Filter className="w-4 h-4" />
            Advanced Filters
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>

          {Object.keys(filters).length > 0 && <button onClick={clearFilters} className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
              Clear all filters
            </button>}
        </div>

        {/* Active Filters */}
        {Object.keys(filters).length > 0 && <div className="flex flex-wrap gap-2 mt-4">
            {Object.entries(filters).map(([key, value]) => <div key={key} className="flex items-center gap-2 px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm">
                <span className="font-medium">{key}:</span>
                <span>{String(value)}</span>
                <button onClick={() => removeFilter(key)} className="hover:text-indigo-900 dark:hover:text-indigo-100">
                  <X className="w-3 h-3" />
                </button>
              </div>)}
          </div>}

        {/* Filters Panel */}
        {showFilters && <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Genre Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Genre
                </label>
                <select onChange={e => applyFilter('genre', e.target.value)} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option value="">All Genres</option>
                  <option value="rock">Rock</option>
                  <option value="indie">Indie</option>
                  <option value="electronic">Electronic</option>
                  <option value="hip-hop">Hip Hop</option>
                </select>
              </div>

              {/* Location Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Location
                </label>
                <input type="text" placeholder="City or State" onChange={e => applyFilter('location', e.target.value)} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
              </div>

              {/* Date Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Date
                </label>
                <input type="date" onChange={e => applyFilter('date', e.target.value)} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
              </div>

              {/* Compensation Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Min Compensation
                </label>
                <input type="number" placeholder="$0" onChange={e => applyFilter('minCompensation', e.target.value)} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
              </div>

              {/* Venue Size Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Venue Capacity
                </label>
                <select onChange={e => applyFilter('venueSize', e.target.value)} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option value="">Any Size</option>
                  <option value="small">Small (&lt;200)</option>
                  <option value="medium">Medium (200-500)</option>
                  <option value="large">Large (500-1000)</option>
                  <option value="xlarge">Extra Large (1000+)</option>
                </select>
              </div>

              {/* Verified Only */}
              <div className="flex items-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" onChange={e => applyFilter('verifiedOnly', e.target.checked)} className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Verified promoters only
                  </span>
                </label>
              </div>
            </div>
          </div>}
      </Card>

      {/* Search Results */}
      {loading && <div className="text-center py-12">
          <div className="inline-block w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="mt-4 text-gray-600 dark:text-gray-400">Searching...</p>
        </div>}

      {!loading && results.length > 0 && <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Found {results.length} results for "{query}"
          </p>
          {results.map(result => <Card key={result.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {result.title}
                </h3>
                <span className="text-xs px-2 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded">
                  {result.type}
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {result.description}
              </p>
              {result.metadata && <div className="flex flex-wrap gap-2">
                  {Object.entries(result.metadata).map(([key, value]) => <span key={key} className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded">
                      {key}: {String(value)}
                    </span>)}
                </div>}
            </Card>)}
        </div>}

      {!loading && query && results.length === 0 && <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">
            No results found for "{query}"
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            Try adjusting your search or filters
          </p>
        </div>}
    </div>;
}