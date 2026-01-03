import React, { useCallback, useEffect, useRef } from 'react';
/**
 * Keyboard Shortcuts Hook
 *
 * Global keyboard shortcut management
 */
import { useNavigate } from 'react-router-dom';
interface ShortcutHandler {
  keys: string[];
  callback: () => void;
  description?: string;
  preventDefault?: boolean;
}
/**
 * Hook for registering keyboard shortcuts
 */
export function useKeyboardShortcuts(shortcuts: ShortcutHandler[]) {
  const pressedKeys = useRef<Set<string>>(new Set());
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    // Ignore if typing in input/textarea
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
      return;
    }
    // Add key to pressed keys
    const key = getKeyString(event);
    pressedKeys.current.add(key);
    // Check if any shortcut matches
    for (const shortcut of shortcuts) {
      if (matchesShortcut(pressedKeys.current, shortcut.keys)) {
        if (shortcut.preventDefault !== false) {
          event.preventDefault();
        }
        shortcut.callback();
        pressedKeys.current.clear();
        break;
      }
    }
  }, [shortcuts]);
  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    const key = getKeyString(event);
    pressedKeys.current.delete(key);
  }, []);
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);
}
/**
 * Get normalized key string from event
 */
function getKeyString(event: KeyboardEvent): string {
  const key = event.key.toLowerCase();
  // Handle modifier keys
  if (event.metaKey || event.ctrlKey) return 'cmd';
  if (event.altKey) return 'alt';
  if (event.shiftKey) return 'shift';
  return key;
}
/**
 * Check if pressed keys match shortcut
 */
function matchesShortcut(pressedKeys: Set<string>, shortcutKeys: string[]): boolean {
  if (pressedKeys.size !== shortcutKeys.length) return false;
  const normalizedShortcut = shortcutKeys.map(k => k.toLowerCase());
  for (const key of normalizedShortcut) {
    if (!pressedKeys.has(key)) return false;
  }
  return true;
}
/**
 * Hook for global navigation shortcuts
 */
export function useGlobalShortcuts() {
  const navigate = useNavigate();
  useKeyboardShortcuts([
  // Navigation
  {
    keys: ['g', 'h'],
    callback: () => navigate('/'),
    description: 'Go to Home'
  }, {
    keys: ['g', 'b'],
    callback: () => navigate('/browse'),
    description: 'Go to Browse'
  }, {
    keys: ['g', 'm'],
    callback: () => navigate('/messages'),
    description: 'Go to Messages'
  }, {
    keys: ['g', 'p'],
    callback: () => navigate('/profile'),
    description: 'Go to Profile'
  }, {
    keys: ['g', 's'],
    callback: () => navigate('/settings'),
    description: 'Go to Settings'
  },
  // Search
  {
    keys: ['/'],
    callback: () => {
      const searchInput = document.querySelector<HTMLInputElement>('[data-search-input]');
      searchInput?.focus();
    },
    description: 'Focus search'
  },
  // Help
  {
    keys: ['?'],
    callback: () => {
      // Trigger keyboard shortcuts modal
      window.dispatchEvent(new CustomEvent('show-shortcuts'));
    },
    description: 'Show keyboard shortcuts'
  }]);
}
/**
 * Hook for modal/dialog shortcuts
 */
export function useModalShortcuts(onClose: () => void) {
  useKeyboardShortcuts([{
    keys: ['escape'],
    callback: onClose,
    description: 'Close modal'
  }]);
}
/**
 * Hook for form shortcuts
 */
export function useFormShortcuts(onSave: () => void, onCancel?: () => void) {
  useKeyboardShortcuts([{
    keys: ['cmd', 's'],
    callback: onSave,
    description: 'Save'
  }, ...(onCancel ? [{
    keys: ['escape'],
    callback: onCancel,
    description: 'Cancel'
  }] : [])]);
}