import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface SiteImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SiteImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SiteImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EDEBE6] text-[#57534E] p-6 text-center ${className}`}
      >
        <Mountain className="h-8 w-8 stroke-[1.5] text-[#1F4A38]/70 mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-[#1C1B19]">
          {fallbackTitle || 'Kashliwal Sadan'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
