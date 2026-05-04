import React, { useState } from 'react';
import { Star, Bookmark, Trash2, Edit2, MoreVertical, Check } from 'lucide-react';
import { SavedFilter } from '../data/mockSavedFilters';
import { Button } from './ui/Button';
interface SavedFiltersDropdownProps {
  savedFilters: SavedFilter[];
  onLoadFilter: (filter: SavedFilter) => void;
  onEditFilter: (filter: SavedFilter) => void;
  onDeleteFilter: (filterId: string) => void;
  onSetDefault: (filterId: string) => void;
}
export function SavedFiltersDropdown({
  savedFilters,
  onLoadFilter,
  onEditFilter,
  onDeleteFilter,
  onSetDefault
}: SavedFiltersDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  if (savedFilters.length === 0) return null;
  const sortedFilters = [...savedFilters].sort((a, b) => {
    if (a.isDefault) return -1;
    if (b.isDefault) return 1;
    return b.useCount - a.useCount;
  });
  return <div className="relative">
      <Button variant="outline" onClick={() => setIsOpen(!isOpen)} className="relative">
        <Bookmark className="w-4 h-4 mr-2" />
        Saved Filters
        {savedFilters.some(f => f.isDefault) && <Star className="w-3 h-3 ml-2 text-yellow-500 fill-yellow-500" />}
      </Button>

      {isOpen && <>
          <div className="fixed inset-0 z-10" onClick={() => {
        setIsOpen(false);
        setActiveMenu(null);
      }} />
          <div className="absolute top-full mt-2 right-0 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-20 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Saved Filters
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {savedFilters.length}{' '}
                {savedFilters.length === 1 ? 'filter' : 'filters'} saved
              </p>
            </div>

            <div className="max-h-96 overflow-y-auto">
              {sortedFilters.map(filter => <div key={filter.id} className="group relative border-b border-gray-100 dark:border-gray-700 last:border-0">
                  <button onClick={() => {
              onLoadFilter(filter);
              setIsOpen(false);
              setActiveMenu(null);
            }} className="w-full text-left p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {filter.isDefault && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 flex-shrink-0" />}
                          <h4 className="font-medium text-gray-900 dark:text-white truncate">
                            {filter.name}
                          </h4>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                          <span>Used {filter.useCount} times</span>
                          {filter.lastUsed && <>
                              <span>•</span>
                              <span>
                                Last used{' '}
                                {new Date(filter.lastUsed).toLocaleDateString()}
                              </span>
                            </>}
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {filter.filters.location && <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                              {filter.filters.location}
                            </span>}
                          {filter.filters.genre && <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                              {filter.filters.genre}
                            </span>}
                          {filter.filters.compensation && <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                              {filter.filters.compensation}
                            </span>}
                          {filter.filters.minPayout && <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                              ${filter.filters.minPayout}+
                            </span>}
                        </div>
                      </div>
                      <button onClick={e => {
                  e.stopPropagation();
                  setActiveMenu(activeMenu === filter.id ? null : filter.id);
                }} className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors opacity-0 group-hover:opacity-100">
                        <MoreVertical className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                      </button>
                    </div>
                  </button>

                  {/* Context Menu */}
                  {activeMenu === filter.id && <div className="absolute right-2 top-2 mt-8 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-30 animate-in fade-in slide-in-from-top-1 duration-150">
                      <button onClick={e => {
                e.stopPropagation();
                onSetDefault(filter.id);
                setActiveMenu(null);
              }} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors rounded-t-lg">
                        {filter.isDefault ? <>
                            <Check className="w-4 h-4 text-yellow-500" />
                            <span>Default filter</span>
                          </> : <>
                            <Star className="w-4 h-4" />
                            <span>Set as default</span>
                          </>}
                      </button>
                      <button onClick={e => {
                e.stopPropagation();
                onEditFilter(filter);
                setActiveMenu(null);
                setIsOpen(false);
              }} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <Edit2 className="w-4 h-4" />
                        <span>Edit filter</span>
                      </button>
                      <button onClick={e => {
                e.stopPropagation();
                if (confirm(`Delete "${filter.name}"?`)) {
                  onDeleteFilter(filter.id);
                }
                setActiveMenu(null);
              }} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-b-lg">
                        <Trash2 className="w-4 h-4" />
                        <span>Delete filter</span>
                      </button>
                    </div>}
                </div>)}
            </div>
          </div>
        </>}
    </div>;
}