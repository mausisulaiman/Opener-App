import React, { useState, Fragment } from 'react';
import { X, Command, Search, Plus, Settings, HelpCircle } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { useFocusManagement } from '../hooks/useFocusManagement';
interface Shortcut {
  keys: string[];
  description: string;
  category: string;
}
const shortcuts: Shortcut[] = [
// Navigation
{
  keys: ['G', 'H'],
  description: 'Go to Home',
  category: 'Navigation'
}, {
  keys: ['G', 'B'],
  description: 'Go to Browse',
  category: 'Navigation'
}, {
  keys: ['G', 'M'],
  description: 'Go to Messages',
  category: 'Navigation'
}, {
  keys: ['G', 'P'],
  description: 'Go to Profile',
  category: 'Navigation'
}, {
  keys: ['G', 'S'],
  description: 'Go to Settings',
  category: 'Navigation'
},
// Actions
{
  keys: ['C'],
  description: 'Create new opening',
  category: 'Actions'
}, {
  keys: ['N'],
  description: 'New message',
  category: 'Actions'
}, {
  keys: ['F'],
  description: 'Toggle favorite',
  category: 'Actions'
}, {
  keys: ['S'],
  description: 'Save draft',
  category: 'Actions'
},
// Search
{
  keys: ['/'],
  description: 'Focus search',
  category: 'Search'
}, {
  keys: ['Cmd', 'K'],
  description: 'Command palette',
  category: 'Search'
}, {
  keys: ['Esc'],
  description: 'Clear search',
  category: 'Search'
},
// General
{
  keys: ['?'],
  description: 'Show keyboard shortcuts',
  category: 'General'
}, {
  keys: ['Cmd', ','],
  description: 'Open settings',
  category: 'General'
}, {
  keys: ['Esc'],
  description: 'Close modal/dialog',
  category: 'General'
}];
interface KeyboardShortcutsGuideProps {
  isOpen: boolean;
  onClose: () => void;
}
export function KeyboardShortcutsGuide({
  isOpen,
  onClose
}: KeyboardShortcutsGuideProps) {
  const {
    containerRef
  } = useFocusManagement({
    isOpen,
    onClose,
    trapFocus: true,
    autoFocus: true
  });
  if (!isOpen) return null;
  const categories = Array.from(new Set(shortcuts.map(s => s.category)));
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <Card ref={containerRef as React.RefObject<HTMLDivElement>} className="w-full max-w-3xl max-h-[80vh] overflow-hidden flex flex-col" role="dialog" aria-modal="true" aria-labelledby="shortcuts-title">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
              <Command className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h2 id="shortcuts-title" className="text-2xl font-bold text-gray-900 dark:text-white">
              Keyboard Shortcuts
            </h2>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-label="Close shortcuts guide">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-8">
            {categories.map(category => <div key={category}>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {category}
                </h3>
                <div className="space-y-3">
                  {shortcuts.filter(s => s.category === category).map((shortcut, index) => <div key={index} className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                        <span className="text-gray-700 dark:text-gray-300">
                          {shortcut.description}
                        </span>
                        <div className="flex items-center gap-1">
                          {shortcut.keys.map((key, keyIndex) => <Fragment key={keyIndex}>
                              <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded shadow-sm">
                                {key}
                              </kbd>
                              {keyIndex < shortcut.keys.length - 1 && <span className="text-gray-400 dark:text-gray-500 text-xs">
                                  +
                                </span>}
                            </Fragment>)}
                        </div>
                      </div>)}
                </div>
              </div>)}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <HelpCircle className="w-4 h-4" />
            <span>
              Press{' '}
              <kbd className="px-1.5 py-0.5 text-xs font-semibold bg-gray-200 dark:bg-gray-700 rounded">
                ?
              </kbd>{' '}
              anytime to open this guide
            </span>
          </div>
        </div>
      </Card>
    </div>;
}
/**
 * Floating keyboard shortcut button
 */
export function KeyboardShortcutButton() {
  const [isOpen, setIsOpen] = useState(false);
  return <>
      <button onClick={() => setIsOpen(true)} className="fixed bottom-6 right-6 w-12 h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center z-40" aria-label="Show keyboard shortcuts" title="Keyboard shortcuts (?)">
        <Command className="w-5 h-5" />
      </button>

      <KeyboardShortcutsGuide isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>;
}