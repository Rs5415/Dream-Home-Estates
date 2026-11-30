import {useState} from 'react';
import {Building2} from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  priority?: boolean;
}

export function ArchitecturalImage({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
  priority = false,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EAE7DF] via-[#DFDBD1] to-[#D4CFC2] text-[#3B3E45] p-6 text-center"
      >
        <Building2 className="w-8 h-8 text-[#1B4D3E] mb-3" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-sm font-medium tracking-tight text-[#181A1F]">{fallbackTitle}</span>
        <span className="text-xs text-[#525866] mt-1">Dream Home Estates · Deoghar</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
