import React, { createElement } from 'react';
/**
 * Test Helper Utilities
 *
 * Common utilities for writing unit tests
 */

import { render, RenderOptions, RenderResult } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { LanguageProvider } from '../hooks/useLanguage';
// Mock user for testing
export const mockUser = {
  id: 'user-123',
  email: 'test@example.com',
  username: 'testuser',
  role: 'artist',
  verified: true
};
// Mock opening for testing
export const mockOpening = {
  id: 'opening-123',
  title: 'Opening for The Midnight',
  headliner: 'The Midnight',
  venue: {
    id: 'venue-456',
    name: 'The Fillmore',
    city: 'San Francisco',
    state: 'CA',
    capacity: 1200
  },
  date: '2024-06-15T20:00:00Z',
  genre: ['Electronic', 'Synthwave'],
  compensation: {
    type: 'paid',
    amount: 500,
    currency: 'USD'
  },
  status: 'open'
};
/**
 * Custom render function with providers
 */
interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  initialRoute?: string;
  provideLanguage?: boolean;
}
export function renderWithProviders(ui: ReactElement, options?: CustomRenderOptions): RenderResult {
  const {
    initialRoute = '/',
    provideLanguage = true,
    ...renderOptions
  } = options || {};
  // Set initial route
  if (initialRoute !== '/') {
    window.history.pushState({}, 'Test page', initialRoute);
  }
  const Wrapper = ({
    children
  }: {
    children: React.ReactNode;
  }) => {
    let content = <BrowserRouter>{children}</BrowserRouter>;
    if (provideLanguage) {
      content = <LanguageProvider>{content}</LanguageProvider>;
    }
    return content;
  };
  return render(ui, {
    wrapper: Wrapper,
    ...renderOptions
  });
}
/**
 * Wait for async operations
 */
export const waitForAsync = () => new Promise(resolve => setTimeout(resolve, 0));
/**
 * Mock fetch response
 */
export function mockFetchResponse(data: any, ok = true, status = 200) {
  return Promise.resolve({
    ok,
    status,
    json: () => Promise.resolve(data),
    text: () => Promise.resolve(JSON.stringify(data)),
    headers: new Headers()
  } as Response);
}
/**
 * Mock fetch error
 */
export function mockFetchError(message = 'Network error') {
  return Promise.reject(new Error(message));
}
/**
 * Setup fetch mock
 */
export function setupFetchMock(response: any, ok = true) {
  global.fetch = jest.fn(() => mockFetchResponse(response, ok));
}
/**
 * Reset fetch mock
 */
export function resetFetchMock() {
  if (global.fetch && typeof global.fetch === 'function' && 'mockClear' in global.fetch) {
    ;
    (global.fetch as jest.Mock).mockClear();
  }
}
/**
 * Mock localStorage
 */
export const mockLocalStorage = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
    get length() {
      return Object.keys(store).length;
    },
    key: (index: number) => {
      const keys = Object.keys(store);
      return keys[index] || null;
    }
  };
})();
/**
 * Mock sessionStorage
 */
export const mockSessionStorage = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
    get length() {
      return Object.keys(store).length;
    },
    key: (index: number) => {
      const keys = Object.keys(store);
      return keys[index] || null;
    }
  };
})();
/**
 * Create mock file
 */
export function createMockFile(name: string, size: number, type: string): File {
  const blob = new Blob(['a'.repeat(size)], {
    type
  });
  return new File([blob], name, {
    type
  });
}
/**
 * Create mock image file
 */
export function createMockImageFile(name = 'test.jpg', size = 1024): File {
  return createMockFile(name, size, 'image/jpeg');
}
/**
 * Simulate file upload
 */
export function simulateFileUpload(input: HTMLInputElement, files: File[]) {
  Object.defineProperty(input, 'files', {
    value: files,
    writable: false
  });
  const event = new Event('change', {
    bubbles: true
  });
  input.dispatchEvent(event);
}
/**
 * Wait for element to be removed
 */
export async function waitForElementToBeRemoved(callback: () => HTMLElement | null, options?: {
  timeout?: number;
}) {
  const {
    timeout = 1000
  } = options || {};
  const startTime = Date.now();
  while (callback() !== null) {
    if (Date.now() - startTime > timeout) {
      throw new Error('Timeout waiting for element to be removed');
    }
    await new Promise(resolve => setTimeout(resolve, 50));
  }
}
/**
 * Create mock date
 */
export function createMockDate(dateString: string): Date {
  return new Date(dateString);
}
/**
 * Mock timer utilities
 */
export const mockTimers = {
  useFakeTimers: () => jest.useFakeTimers(),
  useRealTimers: () => jest.useRealTimers(),
  advanceTimersByTime: (ms: number) => jest.advanceTimersByTime(ms),
  runAllTimers: () => jest.runAllTimers(),
  runOnlyPendingTimers: () => jest.runOnlyPendingTimers()
};
/**
 * Create mock intersection observer entry
 */
export function createMockIntersectionObserverEntry(isIntersecting: boolean): IntersectionObserverEntry {
  return {
    isIntersecting,
    boundingClientRect: {} as DOMRectReadOnly,
    intersectionRatio: isIntersecting ? 1 : 0,
    intersectionRect: {} as DOMRectReadOnly,
    rootBounds: null,
    target: document.createElement('div'),
    time: Date.now()
  };
}
/**
 * Assert error thrown
 */
export async function expectToThrow(fn: () => any, errorMessage?: string) {
  let error: Error | null = null;
  try {
    await fn();
  } catch (e) {
    error = e as Error;
  }
  expect(error).not.toBeNull();
  if (errorMessage) {
    expect(error?.message).toContain(errorMessage);
  }
}
/**
 * Create mock console
 */
export function createMockConsole() {
  const originalConsole = {
    ...console
  };
  return {
    mock: () => {
      console.log = jest.fn();
      console.warn = jest.fn();
      console.error = jest.fn();
      console.info = jest.fn();
    },
    restore: () => {
      console.log = originalConsole.log;
      console.warn = originalConsole.warn;
      console.error = originalConsole.error;
      console.info = originalConsole.info;
    },
    getLogs: () => (console.log as jest.Mock).mock.calls,
    getWarnings: () => (console.warn as jest.Mock).mock.calls,
    getErrors: () => (console.error as jest.Mock).mock.calls
  };
}
/**
 * Test data generators
 */
export const generators = {
  user: (overrides?: Partial<typeof mockUser>) => ({
    ...mockUser,
    ...overrides
  }),
  opening: (overrides?: Partial<typeof mockOpening>) => ({
    ...mockOpening,
    ...overrides
  }),
  application: (overrides?: any) => ({
    id: 'app-123',
    openingId: 'opening-123',
    artistId: 'user-123',
    status: 'pending',
    submittedAt: new Date().toISOString(),
    ...overrides
  }),
  message: (overrides?: any) => ({
    id: 'msg-123',
    threadId: 'thread-123',
    senderId: 'user-123',
    content: 'Test message',
    timestamp: new Date().toISOString(),
    read: false,
    ...overrides
  })
};
/**
 * Custom matchers
 */
export const customMatchers = {
  toBeInTheDocument: (element: HTMLElement | null) => {
    const pass = element !== null && document.body.contains(element);
    return {
      pass,
      message: () => pass ? 'Element is in the document' : 'Element is not in the document'
    };
  },
  toHaveClass: (element: HTMLElement, className: string) => {
    const pass = element.classList.contains(className);
    return {
      pass,
      message: () => pass ? `Element has class "${className}"` : `Element does not have class "${className}"`
    };
  }
};