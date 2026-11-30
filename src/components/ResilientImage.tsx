import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ResilientImage({ src, alt, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-tag-linen text-primary/70 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="w-6 h-6 text-peach-stitch" strokeWidth={1.6} />
        <span className="font-body text-body-sm text-primary/80 max-w-[180px] text-pretty">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
