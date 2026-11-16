import React from 'react';

export default function OrvaLogo({
  variant = 'light', // 'light' (cream text on dark bg) | 'dark' (espresso text on cream bg)
  showSlogan = false,
  divisionBadge = null,
  size = 'md', // 'sm' | 'md' | 'lg'
  className = '',
}) {
  const isLight = variant === 'light';
  const primaryColor = isLight ? '#F5E9DF' : '#2B1712';
  const accentColor = isLight ? '#D6A98C' : '#783F2B';
  const borderColor = isLight ? 'rgba(214, 169, 140, 0.35)' : 'rgba(74, 38, 30, 0.25)';

  const sizeMap = {
    sm: { icon: 28, title: 'text-xl tracking-[0.28em]', sub: 'text-[9px]' },
    md: { icon: 36, title: 'text-2xl md:text-3xl tracking-[0.3em]', sub: 'text-[10px]' },
    lg: { icon: 48, title: 'text-3xl md:text-5xl tracking-[0.32em]', sub: 'text-xs' },
  }[size] || { icon: 36, title: 'text-2xl tracking-[0.3em]', sub: 'text-[10px]' };

  return (
    <div className={`inline-flex items-center gap-3.5 select-none group ${className}`}>
      {/* Architectural Emblem */}
      <div
        className="relative flex items-center justify-center transition-transform duration-500 group-hover:scale-105"
        style={{ width: sizeMap.icon, height: sizeMap.icon }}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-hidden="true"
        >
          {/* Outer architectural frame */}
          <rect
            x="1.5"
            y="1.5"
            width="45"
            height="45"
            rx="4"
            stroke={borderColor}
            strokeWidth="1"
          />
          {/* Corner editorial ticks */}
          <path d="M1.5 9V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H9" stroke={accentColor} strokeWidth="1.4" />
          <path d="M46.5 39V44.5C46.5 45.6046 45.6046 46.5 44.5 46.5H39" stroke={accentColor} strokeWidth="1.4" />
          {/* Outer O ring */}
          <circle
            cx="24"
            cy="24"
            r="14"
            stroke={primaryColor}
            strokeWidth="2"
          />
          {/* Inner meridian */}
          <ellipse
            cx="24"
            cy="24"
            rx="6.8"
            ry="14"
            stroke={accentColor}
            strokeWidth="1.2"
          />
          {/* Horizontal axis line */}
          <line
            x1="10"
            y1="24"
            x2="38"
            y2="24"
            stroke={accentColor}
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          {/* Center focal point */}
          <circle cx="24" cy="24" r="2.2" fill={accentColor} />
        </svg>
      </div>

      {/* Wordmark & optional subtitle/badge */}
      <div className="flex flex-col">
        <div className="flex items-center gap-2.5">
          <span
            className={`font-serif font-semibold leading-none ${sizeMap.title}`}
            style={{ color: primaryColor }}
          >
            ORVA
          </span>
          {divisionBadge && (
            <span
              className="font-mono text-[10px] uppercase tracking-[0.2em] px-2 py-0.5 border"
              style={{
                color: accentColor,
                borderColor: borderColor,
                backgroundColor: isLight ? 'rgba(74, 38, 30, 0.45)' : 'rgba(214, 169, 140, 0.2)',
              }}
            >
              {divisionBadge}
            </span>
          )}
        </div>
        {showSlogan && (
          <span
            className={`font-mono uppercase tracking-[0.22em] mt-1 ${sizeMap.sub}`}
            style={{ color: accentColor }}
          >
            Creative • Digital • Visual
          </span>
        )}
      </div>
    </div>
  );
}
