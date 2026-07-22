import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  variant?: 'wordmark' | 'badge' | 'hero';
  color?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  variant = 'wordmark',
  onClick,
}) => {
  // 1. Script Wordmark Image (Transparent Gold PNG)
  if (variant === 'wordmark') {
    const heights = {
      sm: 'h-7 md:h-9',
      md: 'h-9 md:h-11',
      lg: 'h-12 md:h-14',
      xl: 'h-16 md:h-20',
      hero: 'h-24 sm:h-32 md:h-40',
    };

    const hClass = heights[size] || heights.md;

    return (
      <div
        onClick={onClick}
        className={`inline-flex items-center select-none cursor-pointer group ${className}`}
      >
        <img
          src="/nav-logo.png"
          alt="Chaupati Script Logo"
          className={`${hClass} w-auto object-contain transition-transform duration-300 group-hover:scale-105 filter drop-shadow-[0_2px_10px_rgba(236,194,70,0.3)]`}
        />
      </div>
    );
  }

  // 2. Official Circular Seal Badge Variant (Transparent PNG)
  const badgeSizes = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-24 h-24',
    xl: 'w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72',
    hero: 'w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96',
  };

  const badgeDim = badgeSizes[size] || badgeSizes.md;

  if (variant === 'hero') {
    return (
      <div
        onClick={onClick}
        className={`inline-flex flex-col items-center select-none cursor-pointer ${className}`}
      >
        {/* Badge with glowing gold halo */}
        <div className="relative group">
          <div className="absolute inset-0 rounded-full bg-[#ecc246]/25 blur-2xl group-hover:bg-[#ecc246]/40 transition-all duration-500" />
          <div className="relative rounded-full p-1 border-2 border-[#ecc246]/40 shadow-2xl glass-card overflow-hidden">
            <img
              src="/logo-badge.png"
              alt="Chaupati - A Riverfront Restaurant"
              className={`${badgeDim} object-cover rounded-full transition-transform duration-700 group-hover:scale-105`}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center justify-center select-none cursor-pointer ${className}`}
    >
      <div className="relative group">
        <div className="absolute inset-0 rounded-full bg-[#ecc246]/15 blur-lg group-hover:bg-[#ecc246]/30 transition-all" />
        <div className="relative rounded-full p-0.5 border border-[#ecc246]/30 overflow-hidden shadow-lg">
          <img
            src="/logo-badge.png"
            alt="Chaupati Official Seal"
            className={`${badgeDim} object-cover rounded-full transition-transform duration-300 group-hover:scale-105`}
          />
        </div>
      </div>
    </div>
  );
};
