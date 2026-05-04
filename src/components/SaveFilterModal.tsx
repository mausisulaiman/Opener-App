import React, { useState } from 'react';
import { X, Save, Star } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
interface SaveFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, isDefault: boolean) => void;
  existingNames: string[];
  editMode?: {
    name: string;
    isDefault: boolean;
  };
}
export function SaveFilterModal({
  isOpen,
  onClose,
  onSave,
  existingNames,
  editMode
}: SaveFilterModalProps) {
  const [name, setName] = useState(editMode?.name || '');
  const [isDefault, setIsDefault] = useState(editMode?.isDefault || false);
  const [error, setError] = useState('');
  if (!isOpen) return null;
  const handleSave = () => {
    if (!name.trim()) {
      setError('Please enter a filter name');
      return;
    }
    if (!editMode && existingNames.includes(name.trim())) {
      setError('A filter with this name already exists');
      return;
    }
    onSave(name.trim(), isDefault);
    setName('');
    setIsDefault(false);
    setError('');
    onClose();
  };
  const handleClose = () => {
    setName(editMode?.name || '');
    setIsDefault(editMode?.isDefault || false);
    setError('');
    onClose();
  };
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {editMode ? 'Edit Filter' : 'Save Filter'}
          </h2>
          <button onClick={handleClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Filter Name
            </label>
            <Input placeholder="e.g., Austin Rock Shows" value={name} onChange={e => {
            setName(e.target.value);
            setError('');
          }} error={error} />
          </div>

          <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={isDefault} onChange={e => setIsDefault(e.target.checked)} className="mt-1 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    Set as default filter
                  </span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  This filter will be automatically applied when you visit the
                  browse page
                </p>
              </div>
            </label>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50 rounded-lg p-4">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>Tip:</strong> Saved filters remember all your current
              filter settings including location, genre, compensation, and date
              range.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex gap-3">
          <Button variant="ghost" onClick={handleClose} fullWidth>
            Cancel
          </Button>
          <Button onClick={handleSave} fullWidth>
            <Save className="w-4 h-4 mr-2" />
            {editMode ? 'Update' : 'Save'} Filter
          </Button>
        </div>
      </div>
    </div>;
}