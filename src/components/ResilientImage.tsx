import { useState, type CSSProperties } from 'react';
import { Package } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  style?: CSSProperties;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  loading = 'lazy',
  fetchPriority,
  style,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(loading === 'eager');

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-light-surface-container to-light-surface-container-high flex flex-col items-center justify-center p-6 text-center gap-3"
      >
        <div className="w-12 h-12 rounded-sm border border-light-outline-variant bg-light-surface/70 flex items-center justify-center text-light-primary">
          <Package className="w-5 h-5" strokeWidth={1.5} />
        </div>
        <span className="font-display text-sm tracking-wide text-light-on-surface-variant max-w-[200px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`w-full h-full ${loaded ? '' : 'img-skeleton'}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={fetchPriority === 'high' ? 'sync' : 'async'}
        fetchPriority={fetchPriority ?? 'auto'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        style={style}
      />
    </div>
  );
}
