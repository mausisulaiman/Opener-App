/**
 * Code Splitting Strategy
 *
 * Utilities for optimizing bundle size and load performance
 */

/**
 * Dynamic import with retry logic
 */
export async function dynamicImport<T>(importFunc: () => Promise<T>, retries = 3, delay = 1000): Promise<T> {
  try {
    return await importFunc();
  } catch (error) {
    if (retries > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
      return dynamicImport(importFunc, retries - 1, delay * 2);
    }
    throw error;
  }
}

/**
 * Preload component
 */
export function preloadComponent(importFunc: () => Promise<{
  default: React.ComponentType<any>;
}>) {
  return () => {
    importFunc();
  };
}

/**
 * Prefetch on interaction
 */
export function prefetchOnInteraction(element: HTMLElement, importFunc: () => Promise<any>) {
  const prefetch = () => {
    importFunc();
    element.removeEventListener('mouseenter', prefetch);
    element.removeEventListener('focus', prefetch);
  };
  element.addEventListener('mouseenter', prefetch);
  element.addEventListener('focus', prefetch);
}

/**
 * Prefetch on viewport
 */
export function prefetchOnViewport(element: HTMLElement, importFunc: () => Promise<any>, options?: IntersectionObserverInit) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        importFunc();
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '50px',
    ...options
  });
  observer.observe(element);
  return () => observer.disconnect();
}

/**
 * Bundle size analyzer
 */
export function analyzeBundleSize() {
  if (process.env.NODE_ENV === 'development') {
    const scripts = Array.from(document.querySelectorAll('script[src]'));
    const totalSize = scripts.reduce((sum, script) => {
      const src = script.getAttribute('src');
      if (src) {
        // Estimate based on URL (actual size would need network inspection)
        return sum + 1;
      }
      return sum;
    }, 0);
    console.log(`[Bundle] Loaded ${scripts.length} script(s)`);
    return totalSize;
  }
}

/**
 * Chunk loading error handler
 */
export function handleChunkLoadError(error: Error) {
  if (error.message.includes('Loading chunk')) {
    console.error('Chunk loading failed, reloading page...');

    // Show user-friendly message
    const shouldReload = window.confirm('A new version is available. Reload to get the latest updates?');
    if (shouldReload) {
      window.location.reload();
    }
  }
}

/**
 * Route-based code splitting configuration
 */
export const ROUTE_CHUNKS = {
  // Critical (loaded immediately)
  critical: ['landing', 'login', 'signup'],
  // High priority (preloaded)
  high: ['browse', 'opening-detail', 'messages', 'dashboard'],
  // Medium priority (loaded on demand)
  medium: ['profile', 'settings', 'payments'],
  // Low priority (lazy loaded)
  low: ['admin', 'analytics', 'disputes', 'achievements']
};

/**
 * Component-based code splitting configuration
 */
export const COMPONENT_CHUNKS = {
  // Always loaded
  core: ['Header', 'Footer', 'Button', 'Input', 'Card'],
  // Loaded on interaction
  interactive: ['Modal', 'Dropdown', 'Tooltip', 'Popover'],
  // Loaded on viewport
  viewport: ['Chart', 'Map', 'VideoPlayer', 'ImageGallery'],
  // Loaded on demand
  onDemand: ['RichTextEditor', 'FileUploader', 'Calendar', 'DataTable']
};

/**
 * Webpack magic comments for chunk naming
 */
export const webpackComments = {
  prefetch: '/* webpackPrefetch: true */',
  preload: '/* webpackPreload: true */',
  chunkName: (name: string) => `/* webpackChunkName: "${name}" */`
};

/**
 * Performance monitoring for code splitting
 */
export class CodeSplitMonitor {
  private loadTimes: Map<string, number> = new Map();
  private errors: Map<string, Error> = new Map();
  trackLoad(chunkName: string, startTime: number) {
    const loadTime = performance.now() - startTime;
    this.loadTimes.set(chunkName, loadTime);
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Chunk] ${chunkName} loaded in ${loadTime.toFixed(2)}ms`);
    }
  }
  trackError(chunkName: string, error: Error) {
    this.errors.set(chunkName, error);
    console.error(`[Chunk] ${chunkName} failed to load:`, error);
  }
  getMetrics() {
    return {
      loadTimes: Object.fromEntries(this.loadTimes),
      errors: Object.fromEntries(this.errors),
      averageLoadTime: Array.from(this.loadTimes.values()).reduce((a, b) => a + b, 0) / this.loadTimes.size
    };
  }
}
export const codeSplitMonitor = new CodeSplitMonitor();

/**
 * Optimize bundle with tree shaking hints
 */
export const treeShakingHints = {
  // Mark pure functions
  pure: '/*#__PURE__*/',
  // Mark side effect free modules
  sideEffectFree: '/*#__SIDE_EFFECT_FREE__*/'
};

/**
 * Bundle optimization recommendations
 */
export const OPTIMIZATION_TIPS = {
  // Use dynamic imports for large dependencies
  largeDependencies: ['moment',
  // Use date-fns instead
  'lodash',
  // Use lodash-es or individual imports
  'chart.js' // Load on demand
  ],
  // Externalize these in production
  externals: ['react', 'react-dom', 'react-router-dom'],
  // Lazy load these features
  lazyFeatures: ['pdf-viewer', 'video-player', 'rich-text-editor', 'data-visualization']
};