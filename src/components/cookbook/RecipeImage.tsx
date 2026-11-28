import { useState } from 'react';

interface RecipeImageProps {
  src: string;
  alt: string;
  fallbackEmoji: string;
  fallbackGradient: string;
  className?: string;
}

export function RecipeImage({
  src,
  alt,
  fallbackEmoji,
  fallbackGradient,
  className = '',
}: RecipeImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br ${fallbackGradient} ${className}`}
        aria-label={alt}
      >
        <span className="text-4xl drop-shadow-sm" aria-hidden="true">
          {fallbackEmoji}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#e8dfd0] ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#ece4d5] via-[#f5efe4] to-[#e4dac8]"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
