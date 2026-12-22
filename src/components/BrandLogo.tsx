import React, { useState } from 'react';

interface BrandLogoProps {
  className?: string;
}

const BRAND_LOGO_SRC = '/src/assets/images/demox_turban_logo_1797972874250.jpg';

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'h-10 w-[168px]' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg bg-[#0D1528] px-3 text-sm font-bold tracking-tight text-white font-display whitespace-nowrap shrink-0 border border-slate-700/80 ${className}`}
      >
        DEMOX TURBAN
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-lg bg-[#0D1528] border border-slate-200/80 dark:border-slate-700/80 shrink-0 ${className}`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt="DEMOX TURBAN"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-center scale-[1.06]"
      />
    </span>
  );
};
