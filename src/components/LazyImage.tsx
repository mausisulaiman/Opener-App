import React, { useEffect, useState, useRef, lazy, Component } from 'react';
/**
 * Lazy Image Component
 *
 * Progressive image loading with blur-up effect and intersection observer
 */
interface LazyImageProps {
  src: string;
  alt: string;
  placeholder?: string;
  className?: string;
  width?: number | string;
  height?: number | string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  onLoad?: () => void;
  onError?: () => void;
  threshold?: number;
  rootMargin?: string;
}
export function LazyImage({
  src,
  alt,
  placeholder = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect fill="%23f3f4f6" width="400" height="300"/%3E%3C/svg%3E',
  className = '',
  width,
  height,
  objectFit = 'cover',
  onLoad,
  onError,
  threshold = 0.01,
  rootMargin = '50px'
}: LazyImageProps) {
  const [imageSrc, setImageSrc] = useState(placeholder);
  const [imageRef, setImageRef] = useState<HTMLImageElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  useEffect(() => {
    if (!imageRef) return;
    // Check if IntersectionObserver is supported
    if (!('IntersectionObserver' in window)) {
      setImageSrc(src);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setImageSrc(src);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold,
      rootMargin
    });
    observer.observe(imageRef);
    return () => {
      if (imageRef) {
        observer.unobserve(imageRef);
      }
    };
  }, [imageRef, src, threshold, rootMargin]);
  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };
  const handleError = () => {
    setHasError(true);
    onError?.();
  };
  return <div className={`relative overflow-hidden ${className}`} style={{
    width,
    height
  }}>
      <img ref={setImageRef} src={imageSrc} alt={alt} onLoad={handleLoad} onError={handleError} className={`w-full h-full transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`} style={{
      objectFit
    }} loading="lazy" />

      {/* Blur placeholder */}
      {!isLoaded && !hasError && <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 animate-pulse" aria-hidden="true" />}

      {/* Error state */}
      {hasError && <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
          <div className="text-center text-gray-400 dark:text-gray-600">
            <svg className="w-12 h-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-sm">Failed to load image</p>
          </div>
        </div>}
    </div>;
}
/**
 * Background Image Component with lazy loading
 */
interface LazyBackgroundImageProps {
  src: string;
  children?: React.ReactNode;
  className?: string;
  placeholder?: string;
}
export function LazyBackgroundImage({
  src,
  children,
  className = '',
  placeholder = 'linear-gradient(to bottom, #f3f4f6, #e5e7eb)'
}: LazyBackgroundImageProps) {
  const [backgroundImage, setBackgroundImage] = useState(placeholder);
  const [isLoaded, setIsLoaded] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!elementRef.current) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = new Image();
          img.src = src;
          img.onload = () => {
            setBackgroundImage(`url(${src})`);
            setIsLoaded(true);
          };
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.01,
      rootMargin: '50px'
    });
    observer.observe(elementRef.current);
    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [src]);
  return <div ref={elementRef} className={`transition-all duration-500 ${className} ${isLoaded ? 'opacity-100' : 'opacity-0'}`} style={{
    backgroundImage,
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }}>
      {children}
    </div>;
}
/**
 * Picture element with responsive images
 */
interface ResponsiveImageProps {
  src: string;
  alt: string;
  sources?: {
    srcSet: string;
    media?: string;
    type?: string;
  }[];
  className?: string;
  width?: number | string;
  height?: number | string;
}
export function ResponsiveImage({
  src,
  alt,
  sources = [],
  className = '',
  width,
  height
}: ResponsiveImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  return <picture className={className}>
      {sources.map((source, index) => <source key={index} srcSet={source.srcSet} media={source.media} type={source.type} />)}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" onLoad={() => setIsLoaded(true)} className={`transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`} />
    </picture>;
}