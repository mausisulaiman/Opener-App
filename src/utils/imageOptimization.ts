export interface ImageOptimizationOptions {
  width?: number;
  height?: number;
  quality?: number;
  format?: 'auto' | 'webp' | 'avif' | 'jpg' | 'png';
  fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside';
  gravity?: 'auto' | 'center' | 'north' | 'south' | 'east' | 'west';
}
export class ImageOptimizer {
  private cdnUrl: string;
  constructor(cdnUrl: string = 'https://cdn.opener.app') {
    this.cdnUrl = cdnUrl;
  }

  /**
   * Generate optimized image URL with transformations
   */
  getOptimizedUrl(src: string, options: ImageOptimizationOptions = {}): string {
    const {
      width,
      height,
      quality = 85,
      format = 'auto',
      fit = 'cover',
      gravity = 'auto'
    } = options;

    // If already a full URL, return as-is
    if (src.startsWith('http')) {
      return src;
    }

    // Build transformation parameters
    const params = new URLSearchParams();
    if (width) params.append('w', width.toString());
    if (height) params.append('h', height.toString());
    params.append('q', quality.toString());
    params.append('f', format);
    params.append('fit', fit);
    params.append('g', gravity);
    return `${this.cdnUrl}/${src}?${params.toString()}`;
  }

  /**
   * Generate responsive image srcset
   */
  generateSrcSet(src: string, widths: number[] = [640, 750, 828, 1080, 1200, 1920]): string {
    return widths.map(width => {
      const url = this.getOptimizedUrl(src, {
        width,
        format: 'auto'
      });
      return `${url} ${width}w`;
    }).join(', ');
  }

  /**
   * Generate blur placeholder data URL
   */
  async generateBlurDataUrl(src: string): Promise<string> {
    // In production, this would generate a tiny blurred version
    // For now, return a simple gray placeholder
    return 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAB//2Q==';
  }

  /**
   * Preload critical images
   */
  preloadImage(src: string, options: ImageOptimizationOptions = {}): void {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = this.getOptimizedUrl(src, options);
    if (options.format === 'webp') {
      link.type = 'image/webp';
    } else if (options.format === 'avif') {
      link.type = 'image/avif';
    }
    document.head.appendChild(link);
  }

  /**
   * Lazy load images with Intersection Observer
   */
  lazyLoadImages(selector: string = 'img[data-src]'): void {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            const src = img.getAttribute('data-src');
            if (src) {
              img.src = src;
              img.removeAttribute('data-src');
              observer.unobserve(img);
            }
          }
        });
      });
      document.querySelectorAll(selector).forEach(img => {
        imageObserver.observe(img);
      });
    }
  }
}

// Export singleton instance
export const imageOptimizer = new ImageOptimizer();

// Helper functions
export function getResponsiveImageProps(src: string, alt: string, options: ImageOptimizationOptions = {}) {
  return {
    src: imageOptimizer.getOptimizedUrl(src, options),
    srcSet: imageOptimizer.generateSrcSet(src),
    sizes: '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
    alt,
    loading: 'lazy' as const,
    decoding: 'async' as const
  };
}