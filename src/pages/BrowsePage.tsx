import React, { useEffect, useMemo, useState } from 'react';
import { Filter, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { FilterPanel } from '../components/FilterPanel';
import { OpeningCard } from '../components/OpeningCard';
import { RecommendedSection } from '../components/RecommendedSection';
import { SavedFiltersDropdown } from '../components/SavedFiltersDropdown';
import { SaveFilterModal } from '../components/SaveFilterModal';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { mockOpenings } from '../data/mockOpenings';
import { useGeolocation } from '../hooks/useGeolocation';
import { useRecommendations } from '../hooks/useRecommendations';
import { useAuth } from '../hooks/useAuth';
import { useSavedFilters } from '../hooks/useSavedFilters';
import { LocationPermissionBanner } from '../components/LocationPermissionBanner';
import { Footer } from '../components/Footer';
import { SavedFilter } from '../data/mockSavedFilters';
export function BrowsePage() {
  const navigate = useNavigate();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('date-asc');
  const {
    coordinates,
    calculateDistance
  } = useGeolocation();
  const {
    user
  } = useAuth();
  const recommendations = useRecommendations();
  const {
    getFiltersForUser,
    getDefaultFilterForUser,
    saveFilter,
    updateFilter,
    deleteFilter,
    useFilter: trackFilterUse,
    setDefaultFilter
  } = useSavedFilters();
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    genre: '',
    compensation: '',
    dateRange: '',
    nearMe: false,
    minPayout: '',
    locations: [] as string[]
  });
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [editingFilter, setEditingFilter] = useState<SavedFilter | null>(null);
  const savedFilters = user ? getFiltersForUser(user.id) : [];
  // Load default filter on mount
  useEffect(() => {
    if (user) {
      const defaultFilter = getDefaultFilterForUser(user.id);
      if (defaultFilter) {
        setFilters({
          ...defaultFilter.filters,
          locations: defaultFilter.filters.locations || []
        });
      }
    }
  }, [user, getDefaultFilterForUser]);
  const handleLoadFilter = (filter: SavedFilter) => {
    setFilters({
      ...filter.filters,
      locations: filter.filters.locations || []
    });
    trackFilterUse(filter.id);
  };
  const handleSaveFilter = (name: string, isDefault: boolean) => {
    if (!user) return;
    if (editingFilter) {
      updateFilter(editingFilter.id, {
        name,
        isDefault,
        filters
      });
      setEditingFilter(null);
    } else {
      saveFilter(user.id, name, filters, isDefault);
    }
  };
  const handleEditFilter = (filter: SavedFilter) => {
    setEditingFilter(filter);
    setIsSaveModalOpen(true);
  };
  const handleDeleteFilter = (filterId: string) => {
    deleteFilter(filterId);
  };
  const handleSetDefault = (filterId: string) => {
    if (!user) return;
    setDefaultFilter(user.id, filterId);
  };
  const filteredAndSortedOpenings = useMemo(() => {
    // First, filter the openings
    let filtered = mockOpenings.map(opening => {
      // Add distance if coordinates available
      if (coordinates) {
        const distance = calculateDistance(coordinates.latitude, coordinates.longitude, opening.latitude, opening.longitude);
        return {
          ...opening,
          distance
        };
      }
      return opening;
    }).filter(opening => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch = opening.venue.toLowerCase().includes(searchLower) || opening.headliner.toLowerCase().includes(searchLower) || opening.description.toLowerCase().includes(searchLower) || opening.location.toLowerCase().includes(searchLower) || opening.city.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }
      // Multiple Locations filter
      if (filters.locations && filters.locations.length > 0) {
        const matchesAnyLocation = filters.locations.some(filterLoc => opening.location.toLowerCase().includes(filterLoc.toLowerCase()) || opening.city.toLowerCase().includes(filterLoc.toLowerCase()) || opening.state.toLowerCase().includes(filterLoc.toLowerCase()));
        if (!matchesAnyLocation) return false;
      }
      // Legacy single location filter (for backwards compatibility)
      if (filters.location && !opening.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }
      // Near Me filter (within 50 miles)
      if (filters.nearMe && opening.distance !== undefined) {
        if (opening.distance > 50) return false;
      }
      // Genre filter
      if (filters.genre) {
        const genreMatch = opening.genre.some(g => g.toLowerCase().includes(filters.genre.toLowerCase()));
        if (!genreMatch) return false;
      }
      // Compensation filter
      if (filters.compensation && opening.compensation !== filters.compensation) {
        return false;
      }
      // Min Payout filter
      if (filters.minPayout) {
        const minAmount = parseInt(filters.minPayout);
        if (opening.compensation === 'paid' && opening.amount) {
          // Extract numeric value from amount string (e.g., "$250" -> 250)
          const payoutAmount = parseInt(opening.amount.replace(/[^0-9]/g, ''));
          if (payoutAmount < minAmount) return false;
        } else {
          // If not a paid gig, exclude it when min payout filter is active
          return false;
        }
      }
      // Date range filter
      if (filters.dateRange) {
        const openingDate = new Date(opening.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (filters.dateRange === 'upcoming') {
          const nextWeek = new Date(today);
          nextWeek.setDate(today.getDate() + 7);
          if (openingDate < today || openingDate > nextWeek) return false;
        } else if (filters.dateRange === 'thisMonth') {
          const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
          if (openingDate < today || openingDate > endOfMonth) return false;
        } else if (filters.dateRange === 'nextMonth') {
          const startOfNextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
          const endOfNextMonth = new Date(today.getFullYear(), today.getMonth() + 2, 0);
          if (openingDate < startOfNextMonth || openingDate > endOfNextMonth) return false;
        }
      }
      return true;
    });
    // Then, sort the filtered results
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'date-asc':
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case 'date-desc':
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case 'posted-recent':
          return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
        case 'posted-oldest':
          return new Date(a.postedDate).getTime() - new Date(b.postedDate).getTime();
        case 'compensation':
          const compensationOrder = {
            paid: 3,
            'door-split': 2,
            exposure: 1
          };
          return compensationOrder[b.compensation] - compensationOrder[a.compensation];
        case 'distance':
          if (a.distance !== undefined && b.distance !== undefined) {
            return a.distance - b.distance;
          }
          return 0;
        default:
          return 0;
      }
    });
    return sorted;
  }, [filters, sortBy, coordinates]);
  const activeFilterCount = Object.entries(filters).filter(([key, value]) => {
    if (key === 'nearMe') return value === true;
    if (key === 'locations') return Array.isArray(value) && value.length > 0;
    if (key === 'location') return false; // Don't count if using locations array
    return value !== '';
  }).length;
  const hasActiveFilters = activeFilterCount > 0;
  const showRecommendations = user?.type === 'artist' && !hasActiveFilters;
  return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
      <Header />
      <LocationPermissionBanner />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <div className="md:hidden mb-4 flex gap-2">
            <Button variant="outline" fullWidth onClick={() => setIsMobileFilterOpen(true)} className="flex items-center justify-center relative flex-1">
              <Filter className="w-4 h-4 mr-2" />
              Filters
              {activeFilterCount > 0 && <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-indigo-600 rounded-full">
                  {activeFilterCount}
                </span>}
            </Button>

            <Button variant="secondary" onClick={() => navigate('/swipe')} className="flex items-center justify-center px-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white border-none">
              <Layers className="w-4 h-4 mr-2" />
              Swipe
            </Button>

            {user && savedFilters.length > 0 && <SavedFiltersDropdown savedFilters={savedFilters} onLoadFilter={handleLoadFilter} onEditFilter={handleEditFilter} onDeleteFilter={handleDeleteFilter} onSetDefault={handleSetDefault} />}
          </div>

          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-4">
              {user && savedFilters.length > 0 && <SavedFiltersDropdown savedFilters={savedFilters} onLoadFilter={handleLoadFilter} onEditFilter={handleEditFilter} onDeleteFilter={handleDeleteFilter} onSetDefault={handleSetDefault} />}
              <FilterPanel filters={filters} setFilters={setFilters} onSaveFilter={user ? () => setIsSaveModalOpen(true) : undefined} />
            </div>
          </aside>

          {/* Mobile Filters (Drawer) */}
          {isMobileFilterOpen && <div className="fixed inset-0 z-50 md:hidden animate-in fade-in duration-200">
              <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileFilterOpen(false)} />
              <div className="absolute inset-y-0 right-0 w-full max-w-xs bg-white dark:bg-gray-800 shadow-xl p-4 overflow-y-auto animate-in slide-in-from-right duration-300">
                <FilterPanel filters={filters} setFilters={setFilters} onClose={() => setIsMobileFilterOpen(false)} onSaveFilter={user ? () => {
              setIsSaveModalOpen(true);
              setIsMobileFilterOpen(false);
            } : undefined} />
              </div>
            </div>}

          {/* Main Feed */}
          <div className="flex-1">
            {/* Recommended Sections - Only show when no filters active */}
            {showRecommendations && <>
                {recommendations.forYou.length > 0 && <RecommendedSection openings={recommendations.forYou} title="Recommended for You" subtitle={`Based on your ${user.genres?.join(', ')} preferences${user.location ? ` and ${user.location} location` : ''}`} icon="sparkles" />}

                {recommendations.trending.length > 0 && <RecommendedSection openings={recommendations.trending} title="Artists Like You Applied To" subtitle="Popular among similar artists in your genre" icon="trending" />}
              </>}

            {/* All Openings Section */}
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {showRecommendations ? 'All Openings' : 'Available Openings'}
                  </h1>
                  <p className="text-gray-500 dark:text-gray-400 mt-1">
                    Found {filteredAndSortedOpenings.length}{' '}
                    {filteredAndSortedOpenings.length === 1 ? 'opportunity' : 'opportunities'}
                    {activeFilterCount > 0 && ` matching your filters`}
                  </p>
                </div>

                {/* Sort Dropdown */}
                <div className="w-full sm:w-auto">
                  <Select value={sortBy} onChange={e => setSortBy(e.target.value)} options={[{
                  value: 'date-asc',
                  label: 'Date: Soonest First'
                }, {
                  value: 'date-desc',
                  label: 'Date: Latest First'
                }, {
                  value: 'posted-recent',
                  label: 'Recently Posted'
                }, {
                  value: 'posted-oldest',
                  label: 'Oldest Posts'
                }, {
                  value: 'compensation',
                  label: 'Best Compensation'
                }, ...(coordinates ? [{
                  value: 'distance',
                  label: 'Distance: Nearest First'
                }] : [])]} className="text-sm" />
                </div>
              </div>

              {/* Active Filter Tags */}
              {activeFilterCount > 0 && <div className="flex flex-wrap gap-2 mb-4">
                  {filters.nearMe && <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300">
                      Near Me (50mi)
                      <button onClick={() => setFilters(prev => ({
                  ...prev,
                  nearMe: false
                }))} className="ml-2 hover:text-indigo-900 dark:hover:text-indigo-100">
                        ×
                      </button>
                    </span>}
                  {filters.search && <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300">
                      Search: "{filters.search}"
                      <button onClick={() => setFilters(prev => ({
                  ...prev,
                  search: ''
                }))} className="ml-2 hover:text-indigo-900 dark:hover:text-indigo-100">
                        ×
                      </button>
                    </span>}
                  {filters.locations && filters.locations.map(loc => <span key={loc} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                        Location: {loc}
                        <button onClick={() => setFilters(prev => ({
                  ...prev,
                  locations: prev.locations?.filter(l => l !== loc) || []
                }))} className="ml-2 hover:text-blue-900 dark:hover:text-blue-100">
                          ×
                        </button>
                      </span>)}
                  {filters.location && !filters.locations?.length && <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                      Location: {filters.location}
                      <button onClick={() => setFilters(prev => ({
                  ...prev,
                  location: ''
                }))} className="ml-2 hover:text-blue-900 dark:hover:text-blue-100">
                        ×
                      </button>
                    </span>}
                  {filters.genre && <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                      Genre: {filters.genre}
                      <button onClick={() => setFilters(prev => ({
                  ...prev,
                  genre: ''
                }))} className="ml-2 hover:text-purple-900 dark:hover:text-purple-100">
                        ×
                      </button>
                    </span>}
                  {filters.compensation && <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
                      {filters.compensation === 'paid' ? 'Paid' : filters.compensation === 'door-split' ? 'Door Split' : 'Unpaid'}
                      <button onClick={() => setFilters(prev => ({
                  ...prev,
                  compensation: ''
                }))} className="ml-2 hover:text-green-900 dark:hover:text-green-100">
                        ×
                      </button>
                    </span>}
                  {filters.minPayout && <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300">
                      Min: ${filters.minPayout}+
                      <button onClick={() => setFilters(prev => ({
                  ...prev,
                  minPayout: ''
                }))} className="ml-2 hover:text-emerald-900 dark:hover:text-emerald-100">
                        ×
                      </button>
                    </span>}
                  {filters.dateRange && <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300">
                      {filters.dateRange === 'upcoming' ? 'Next 7 days' : filters.dateRange === 'thisMonth' ? 'This month' : 'Next month'}
                      <button onClick={() => setFilters(prev => ({
                  ...prev,
                  dateRange: ''
                }))} className="ml-2 hover:text-orange-900 dark:hover:text-orange-100">
                        ×
                      </button>
                    </span>}
                </div>}
            </div>

            {filteredAndSortedOpenings.length > 0 ? <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredAndSortedOpenings.map(opening => <OpeningCard key={opening.id} opening={opening} />)}
              </div> : <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-8 h-8 text-gray-400 dark:text-gray-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No openings found
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">
                  {activeFilterCount > 0 ? 'Try adjusting your filters to see more results.' : 'No openings available at the moment. Check back soon!'}
                </p>
                {activeFilterCount > 0 && <Button variant="outline" onClick={() => setFilters({
              search: '',
              location: '',
              genre: '',
              compensation: '',
              dateRange: '',
              nearMe: false,
              minPayout: '',
              locations: []
            })}>
                    Clear all filters
                  </Button>}
              </div>}
          </div>
        </div>
      </main>

      <Footer />

      {/* Save Filter Modal */}
      {user && <SaveFilterModal isOpen={isSaveModalOpen} onClose={() => {
      setIsSaveModalOpen(false);
      setEditingFilter(null);
    }} onSave={handleSaveFilter} existingNames={savedFilters.map(f => f.name)} editMode={editingFilter ? {
      name: editingFilter.name,
      isDefault: editingFilter.isDefault
    } : undefined} />}
    </div>;
}