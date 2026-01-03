import React, { useState } from 'react';
import { Filter, Search, MapPin, Calendar, DollarSign, X, Save, Plus } from 'lucide-react';
import { Input } from './ui/Input';
import { LocationInput } from './ui/LocationInput';
import { Select } from './ui/Select';
import { Button } from './ui/Button';
import { useGeolocation } from '../hooks/useGeolocation';
interface FilterState {
  search: string;
  location: string;
  genre: string;
  compensation: string;
  dateRange: string;
  nearMe: boolean;
  minPayout: string;
  locations?: string[]; // New: array of locations
}
interface FilterPanelProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  className?: string;
  onClose?: () => void;
  onSaveFilter?: () => void;
}
export function FilterPanel({
  filters,
  setFilters,
  className = '',
  onClose,
  onSaveFilter
}: FilterPanelProps) {
  const {
    permissionGranted,
    requestLocation
  } = useGeolocation();
  const [locationInput, setLocationInput] = useState('');
  // Initialize locations array if not present
  const locations = filters.locations || [];
  const handleChange = (key: keyof FilterState, value: string | boolean) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };
  const handleAddLocation = () => {
    if (!locationInput.trim()) return;
    const newLocation = locationInput.trim();
    if (locations.includes(newLocation)) {
      setLocationInput('');
      return;
    }
    setFilters(prev => ({
      ...prev,
      locations: [...(prev.locations || []), newLocation],
      location: '' // Clear single location when using multiple
    }));
    setLocationInput('');
  };
  const handleRemoveLocation = (locationToRemove: string) => {
    setFilters(prev => ({
      ...prev,
      locations: (prev.locations || []).filter(loc => loc !== locationToRemove)
    }));
  };
  const handleNearMeToggle = () => {
    if (!permissionGranted) {
      requestLocation();
    }
    handleChange('nearMe', !filters.nearMe);
    // Clear locations when enabling nearMe
    if (!filters.nearMe) {
      setFilters(prev => ({
        ...prev,
        nearMe: true,
        locations: [],
        location: ''
      }));
    }
  };
  const clearFilters = () => {
    setFilters({
      search: '',
      location: '',
      genre: '',
      compensation: '',
      dateRange: '',
      nearMe: false,
      minPayout: '',
      locations: []
    });
    setLocationInput('');
  };
  const activeFilterCount = Object.entries(filters).filter(([key, value]) => {
    if (key === 'nearMe') return value === true;
    if (key === 'locations') return Array.isArray(value) && value.length > 0;
    if (key === 'location') return false; // Don't count single location if using multiple
    return value !== '';
  }).length;
  const hasActiveFilters = activeFilterCount > 0;
  return <div className={`bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm ${className}`}>
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <Filter className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mr-2" />
          <h2 className="font-bold text-gray-900 dark:text-white">Filters</h2>
          {activeFilterCount > 0 && <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-indigo-600 dark:bg-indigo-500 rounded-full">
              {activeFilterCount}
            </span>}
        </div>
        {onClose && <button onClick={onClose} className="md:hidden text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
            <X className="w-5 h-5" />
          </button>}
      </div>

      <div className="space-y-6 max-h-[calc(100vh-12rem)] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
        {/* Save Filter Button */}
        {hasActiveFilters && onSaveFilter && <Button variant="outline" size="sm" fullWidth onClick={onSaveFilter} className="border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20">
            <Save className="w-4 h-4 mr-2" />
            Save Current Filters
          </Button>}

        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Search className="w-4 h-4 inline mr-1.5" />
            Search
          </label>
          <Input placeholder="Venue, headliner, or keyword..." value={filters.search} onChange={e => handleChange('search', e.target.value)} className="w-full" />
        </div>

        {/* Location & Near Me */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <MapPin className="w-4 h-4 inline mr-1.5" />
            Location
          </label>
          <div className="space-y-3">
            {/* Multiple Locations Input */}
            <div className="space-y-2">
              <div className="flex gap-2">
                <LocationInput placeholder="Add city or state..." value={locationInput} onChange={setLocationInput} disabled={filters.nearMe} onKeyPress={e => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddLocation();
                }
              }} />
                <Button size="sm" onClick={handleAddLocation} disabled={filters.nearMe || !locationInput.trim()} className="flex-shrink-0">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              {/* Selected Locations */}
              {locations.length > 0 && <div className="flex flex-wrap gap-2">
                  {locations.map(loc => <span key={loc} className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm">
                      <MapPin className="w-3 h-3" />
                      {loc}
                      <button onClick={() => handleRemoveLocation(loc)} className="ml-1 hover:text-indigo-900 dark:hover:text-indigo-100">
                        <X className="w-3 h-3" />
                      </button>
                    </span>)}
                </div>}
            </div>

            <button onClick={handleNearMeToggle} className={`flex items-center justify-center w-full px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${filters.nearMe ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/30 dark:border-indigo-800 dark:text-indigo-300' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700'}`}>
              <MapPin className="w-4 h-4 mr-2" />
              {filters.nearMe ? 'Using Current Location' : 'Use Current Location'}
            </button>
          </div>
        </div>

        {/* Date Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Calendar className="w-4 h-4 inline mr-1.5" />
            Date Range
          </label>
          <div className="space-y-2">
            <label className="flex items-center cursor-pointer group">
              <input type="radio" name="dateRange" value="" checked={filters.dateRange === ''} onChange={e => handleChange('dateRange', e.target.value)} className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-gray-600" />
              <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                Any time
              </span>
            </label>
            <label className="flex items-center cursor-pointer group">
              <input type="radio" name="dateRange" value="upcoming" checked={filters.dateRange === 'upcoming'} onChange={e => handleChange('dateRange', e.target.value)} className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-gray-600" />
              <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                Next 7 days
              </span>
            </label>
            <label className="flex items-center cursor-pointer group">
              <input type="radio" name="dateRange" value="thisMonth" checked={filters.dateRange === 'thisMonth'} onChange={e => handleChange('dateRange', e.target.value)} className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-gray-600" />
              <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                This month
              </span>
            </label>
            <label className="flex items-center cursor-pointer group">
              <input type="radio" name="dateRange" value="nextMonth" checked={filters.dateRange === 'nextMonth'} onChange={e => handleChange('dateRange', e.target.value)} className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-gray-600" />
              <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                Next month
              </span>
            </label>
          </div>
        </div>

        {/* Genre */}
        <div>
          <Select label="Genre" placeholder="Any Genre" value={filters.genre} onChange={e => handleChange('genre', e.target.value)} options={[{
          value: 'rock',
          label: 'Rock'
        }, {
          value: 'indie',
          label: 'Indie'
        }, {
          value: 'pop',
          label: 'Pop'
        }, {
          value: 'folk',
          label: 'Folk'
        }, {
          value: 'electronic',
          label: 'Electronic'
        }, {
          value: 'hip hop',
          label: 'Hip Hop'
        }, {
          value: 'metal',
          label: 'Metal'
        }, {
          value: 'punk',
          label: 'Punk'
        }, {
          value: 'jazz',
          label: 'Jazz'
        }]} />
        </div>

        {/* Compensation */}
        <div>
          <Select label="Compensation" placeholder="Any Type" value={filters.compensation} onChange={e => handleChange('compensation', e.target.value)} options={[{
          value: 'paid',
          label: 'Paid Guarantee'
        }, {
          value: 'door-split',
          label: 'Door Split'
        }, {
          value: 'exposure',
          label: 'Unpaid / Exposure'
        }]} />
        </div>

        {/* Min. Payout */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <DollarSign className="w-4 h-4 inline mr-1.5" />
            Min. Payout
          </label>
          <Select placeholder="Any Amount" value={filters.minPayout} onChange={e => handleChange('minPayout', e.target.value)} options={[{
          value: '100',
          label: '$100+'
        }, {
          value: '200',
          label: '$200+'
        }, {
          value: '300',
          label: '$300+'
        }, {
          value: '400',
          label: '$400+'
        }, {
          value: '500',
          label: '$500+'
        }]} />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">
            Only applies to paid gigs
          </p>
        </div>

        {activeFilterCount > 0 && <Button variant="ghost" size="sm" fullWidth onClick={clearFilters} className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20 transition-colors">
            Clear all filters ({activeFilterCount})
          </Button>}
      </div>
    </div>;
}