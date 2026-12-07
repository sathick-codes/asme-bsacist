import React from 'react';

interface OptimizedPictureProps {
  avifSrc?: string;
  webpSrc?: string;
  fallbackSrc: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  objectPosition?: string;
}

export const OptimizedPicture: React.FC<OptimizedPictureProps> = ({
  avifSrc,
  webpSrc,
  fallbackSrc,
  alt,
  width,
  height,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  decoding = 'async',
  objectPosition,
}) => {
  return (
    <picture className={className}>
      {avifSrc ? <source srcSet={avifSrc} type="image/avif" /> : null}
      {webpSrc ? <source srcSet={webpSrc} type="image/webp" /> : null}
      <img
        src={fallbackSrc}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        style={objectPosition ? { objectPosition } : undefined}
        className={imgClassName}
      />
    </picture>
  );
};
