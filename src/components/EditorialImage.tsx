import React, { useState } from 'react';
import { FileText } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  aspectClass?: string;
  priority?: boolean;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Immigrer Au Canada',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClass} w-full bg-slate-100 border border-slate-200 flex flex-col items-center justify-center p-6 text-center rounded-2xl ${className}`}
        role="img"
        aria-label={alt}
      >
        <FileText className="w-8 h-8 text-slate-400 mb-3" strokeWidth={1.5} />
        <p className="text-sm font-medium text-slate-600">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden rounded-2xl bg-slate-100 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
};
