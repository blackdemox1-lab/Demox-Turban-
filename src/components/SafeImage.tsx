import React, { useState } from 'react';
import { Code2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-200/70 to-blue-50 dark:from-slate-800 dark:via-slate-900 dark:to-blue-950/40 text-slate-600 dark:text-slate-300 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Code2 className="w-8 h-8 mb-3 text-blue-700 dark:text-blue-400" strokeWidth={1.6} />
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
