import React, { useEffect, useState, useRef } from 'react';
import { MapPin, Check } from 'lucide-react';
import { mockLocations } from '../../data/mockLocations';
interface LocationInputProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  helperText?: string;
  className?: string;
}
export function LocationInput({
  label,
  value,
  onChange,
  placeholder = 'City, State',
  disabled = false,
  error,
  helperText,
  className = ''
}: LocationInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filteredLocations, setFilteredLocations] = useState<string[]>([]);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (value.length >= 2) {
      const filtered = mockLocations.filter(location => location.toLowerCase().includes(value.toLowerCase()));
      setFilteredLocations(filtered.slice(0, 8)); // Show max 8 results
      setIsOpen(filtered.length > 0);
    } else {
      setFilteredLocations([]);
      setIsOpen(false);
    }
    setHighlightedIndex(-1);
  }, [value]);
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) && inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const handleSelect = (location: string) => {
    onChange(location);
    setIsOpen(false);
    setHighlightedIndex(-1);
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => prev < filteredLocations.length - 1 ? prev + 1 : prev);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < filteredLocations.length) {
          handleSelect(filteredLocations[highlightedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
    }
  };
  return <div className={`relative ${className}`}>
      {label && <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
        </label>}

      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <MapPin className="w-5 h-5 text-gray-400" />
        </div>

        <input ref={inputRef} type="text" value={value} onChange={e => onChange(e.target.value)} onKeyDown={handleKeyDown} onFocus={() => {
        if (value.length >= 2 && filteredLocations.length > 0) {
          setIsOpen(true);
        }
      }} placeholder={placeholder} disabled={disabled} className={`block w-full pl-10 pr-4 py-2.5 rounded-xl border-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200 ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-gray-200 dark:border-gray-700 focus:border-indigo-500 dark:focus:border-indigo-500'} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`} />

        {/* Dropdown */}
        {isOpen && filteredLocations.length > 0 && <div ref={dropdownRef} className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 max-h-64 overflow-auto animate-in fade-in slide-in-from-top-2 duration-200">
            {filteredLocations.map((location, index) => {
          const isSelected = value === location;
          const isHighlighted = index === highlightedIndex;
          return <button key={location} onClick={() => handleSelect(location)} className={`w-full text-left px-4 py-3 flex items-center justify-between transition-colors ${isHighlighted ? 'bg-indigo-50 dark:bg-indigo-900/30' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'} ${index === 0 ? 'rounded-t-xl' : ''} ${index === filteredLocations.length - 1 ? 'rounded-b-xl' : ''}`}>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span className="text-sm text-gray-900 dark:text-white">
                      {location}
                    </span>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />}
                </button>;
        })}
          </div>}
      </div>

      {error && <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{error}</p>}
      {helperText && !error && <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
          {helperText}
        </p>}
    </div>;
}