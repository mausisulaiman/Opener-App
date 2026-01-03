import React, { useCallback, useEffect, useRef } from 'react';
/**
 * Focus Management Hook
 *
 * Manages focus for modals, dialogs, and keyboard navigation
 */

interface FocusManagementOptions {
  isOpen: boolean;
  onClose?: () => void;
  restoreFocus?: boolean;
  autoFocus?: boolean;
  trapFocus?: boolean;
}
/**
 * Hook for managing focus in modals and dialogs
 */
export function useFocusManagement({
  isOpen,
  onClose,
  restoreFocus = true,
  autoFocus = true,
  trapFocus = true
}: FocusManagementOptions) {
  const containerRef = useRef<HTMLElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  // Store previous focus when opening
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
    }
  }, [isOpen]);
  // Auto-focus first focusable element
  useEffect(() => {
    if (isOpen && autoFocus && containerRef.current) {
      const focusableElements = getFocusableElements(containerRef.current);
      if (focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    }
  }, [isOpen, autoFocus]);
  // Restore focus when closing
  useEffect(() => {
    return () => {
      if (restoreFocus && previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
    };
  }, [restoreFocus]);
  // Handle keyboard events
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!isOpen || !containerRef.current) return;
    // Escape key closes
    if (event.key === 'Escape' && onClose) {
      event.preventDefault();
      onClose();
      return;
    }
    // Tab key traps focus
    if (event.key === 'Tab' && trapFocus) {
      const focusableElements = getFocusableElements(containerRef.current);
      if (focusableElements.length === 0) return;
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    }
  }, [isOpen, onClose, trapFocus]);
  // Add/remove keyboard listener
  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);
  return {
    containerRef
  };
}
/**
 * Get all focusable elements within a container
 */
function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = ['a[href]', 'button:not([disabled])', 'textarea:not([disabled])', 'input:not([disabled])', 'select:not([disabled])', '[tabindex]:not([tabindex="-1"])'].join(', ');
  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(element => {
    return element.offsetWidth > 0 && element.offsetHeight > 0 && !element.hasAttribute('hidden');
  });
}
/**
 * Hook for focus trap (simpler version)
 */
export function useFocusTrap(isActive: boolean) {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isActive || !containerRef.current) return;
    const container = containerRef.current;
    const focusableElements = getFocusableElements(container);
    if (focusableElements.length === 0) return;
    // Focus first element
    focusableElements[0].focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isActive]);
  return containerRef;
}
/**
 * Hook for restoring focus
 */
export function useRestoreFocus() {
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const saveFocus = useCallback(() => {
    previousFocusRef.current = document.activeElement as HTMLElement;
  }, []);
  const restoreFocus = useCallback(() => {
    if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, []);
  return {
    saveFocus,
    restoreFocus
  };
}