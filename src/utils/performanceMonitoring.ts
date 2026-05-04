export interface PerformanceMetrics {
  // Core Web Vitals
  lcp?: number; // Largest Contentful Paint
  fid?: number; // First Input Delay
  cls?: number; // Cumulative Layout Shift
  ttfb?: number; // Time to First Byte
  fcp?: number; // First Contentful Paint

  // Custom metrics
  pageLoadTime?: number;
  domContentLoaded?: number;
  resourceLoadTime?: number;
}
export class PerformanceMonitor {
  private metrics: PerformanceMetrics = {};

  /**
   * Initialize performance monitoring
   */
  init(): void {
    if (typeof window === 'undefined') return;

    // Monitor Core Web Vitals
    this.monitorLCP();
    this.monitorFID();
    this.monitorCLS();
    this.monitorTTFB();
    this.monitorFCP();

    // Monitor page load
    this.monitorPageLoad();
  }

  /**
   * Monitor Largest Contentful Paint (LCP)
   */
  private monitorLCP(): void {
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver(list => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1] as any;
          this.metrics.lcp = lastEntry.renderTime || lastEntry.loadTime;
          this.reportMetric('LCP', this.metrics.lcp);
        });
        observer.observe({
          entryTypes: ['largest-contentful-paint']
        });
      } catch (e) {
        console.error('LCP monitoring error:', e);
      }
    }
  }

  /**
   * Monitor First Input Delay (FID)
   */
  private monitorFID(): void {
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver(list => {
          const entries = list.getEntries();
          entries.forEach((entry: any) => {
            this.metrics.fid = entry.processingStart - entry.startTime;
            this.reportMetric('FID', this.metrics.fid);
          });
        });
        observer.observe({
          entryTypes: ['first-input']
        });
      } catch (e) {
        console.error('FID monitoring error:', e);
      }
    }
  }

  /**
   * Monitor Cumulative Layout Shift (CLS)
   */
  private monitorCLS(): void {
    if ('PerformanceObserver' in window) {
      try {
        let clsValue = 0;
        const observer = new PerformanceObserver(list => {
          const entries = list.getEntries();
          entries.forEach((entry: any) => {
            if (!entry.hadRecentInput) {
              clsValue += entry.value;
              this.metrics.cls = clsValue;
              this.reportMetric('CLS', this.metrics.cls);
            }
          });
        });
        observer.observe({
          entryTypes: ['layout-shift']
        });
      } catch (e) {
        console.error('CLS monitoring error:', e);
      }
    }
  }

  /**
   * Monitor Time to First Byte (TTFB)
   */
  private monitorTTFB(): void {
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver(list => {
          const entries = list.getEntries();
          entries.forEach((entry: any) => {
            this.metrics.ttfb = entry.responseStart - entry.requestStart;
            this.reportMetric('TTFB', this.metrics.ttfb);
          });
        });
        observer.observe({
          entryTypes: ['navigation']
        });
      } catch (e) {
        console.error('TTFB monitoring error:', e);
      }
    }
  }

  /**
   * Monitor First Contentful Paint (FCP)
   */
  private monitorFCP(): void {
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver(list => {
          const entries = list.getEntries();
          entries.forEach((entry: any) => {
            if (entry.name === 'first-contentful-paint') {
              this.metrics.fcp = entry.startTime;
              this.reportMetric('FCP', this.metrics.fcp);
            }
          });
        });
        observer.observe({
          entryTypes: ['paint']
        });
      } catch (e) {
        console.error('FCP monitoring error:', e);
      }
    }
  }

  /**
   * Monitor page load time
   */
  private monitorPageLoad(): void {
    if (typeof window === 'undefined') return;
    window.addEventListener('load', () => {
      const perfData = performance.timing;
      this.metrics.pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      this.metrics.domContentLoaded = perfData.domContentLoadedEventEnd - perfData.navigationStart;
      this.metrics.resourceLoadTime = perfData.loadEventEnd - perfData.domContentLoadedEventEnd;
      this.reportMetric('PageLoad', this.metrics.pageLoadTime);
    });
  }

  /**
   * Report metric to analytics
   */
  private reportMetric(name: string, value: number): void {
    // Send to analytics service
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;
      (window as any).gtag('event', name, {
        value: Math.round(value),
        event_category: 'Web Vitals',
        non_interaction: true
      });
    }

    // Log in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Performance] ${name}:`, Math.round(value), 'ms');

      // Warn if metric is poor
      const thresholds: Record<string, number> = {
        LCP: 2500,
        FID: 100,
        CLS: 0.1,
        TTFB: 600,
        FCP: 1800
      };
      if (thresholds[name] && value > thresholds[name]) {
        console.warn(`⚠️ ${name} is above threshold: ${Math.round(value)}ms (threshold: ${thresholds[name]}ms)`);
      }
    }
  }

  /**
   * Get all metrics
   */
  getMetrics(): PerformanceMetrics {
    return {
      ...this.metrics
    };
  }

  /**
   * Get performance score (0-100)
   */
  getScore(): number {
    const {
      lcp,
      fid,
      cls
    } = this.metrics;
    if (!lcp || !fid || cls === undefined) return 0;

    // Calculate score based on Core Web Vitals
    const lcpScore = lcp <= 2500 ? 100 : lcp <= 4000 ? 50 : 0;
    const fidScore = fid <= 100 ? 100 : fid <= 300 ? 50 : 0;
    const clsScore = cls <= 0.1 ? 100 : cls <= 0.25 ? 50 : 0;
    return Math.round((lcpScore + fidScore + clsScore) / 3);
  }
}

// Export singleton instance
export const performanceMonitor = new PerformanceMonitor();

// Auto-initialize in browser
if (typeof window !== 'undefined') {
  performanceMonitor.init();
}