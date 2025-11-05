import { lazy } from 'react';

// Performance optimized component loader with loading state
export function withLoadingState(Component: React.ComponentType<any>) {
  return function LoadingWrapper(props: any) {
    return (
      <div className="component-loading">
        <Component {...props} />
      </div>
    );
  };
}

// Optimized image loading
export function OptimizedImage({ src, alt, className }: { 
  src: string; 
  alt: string; 
  className?: string; 
}) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      style={{ 
        contentVisibility: 'auto',
        containIntrinsicSize: '300px 200px'
      }}
    />
  );
}