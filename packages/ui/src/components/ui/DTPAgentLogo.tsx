import React, { useMemo } from 'react';
import { useOptionalThemeSystem } from '@/contexts/useThemeSystem';

interface DTPAgentLogoProps {
  className?: string;
  width?: number;
  height?: number;
  isAnimated?: boolean;
}

export const DTPAgentLogo: React.FC<DTPAgentLogoProps> = ({
  className = '',
  width = 70,
  height = 70,
  isAnimated = false,
}) => {
  const themeContext = useOptionalThemeSystem();

  let isDark = true;
  if (themeContext) {
    isDark = themeContext.currentTheme.metadata.variant !== 'light';
  } else if (typeof window !== 'undefined') {
    isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  const strokeColor = useMemo(() => {
    if (themeContext) {
      return themeContext.currentTheme.colors.surface.foreground;
    }
    if (typeof window !== 'undefined') {
      const fromVars = getComputedStyle(document.documentElement).getPropertyValue('--splash-stroke').trim();
      if (fromVars) {
        return fromVars;
      }
    }
    return isDark ? 'white' : 'black';
  }, [themeContext, isDark]);

  const fillColor = useMemo(() => {
    if (themeContext) {
      const supportsColorMix =
        typeof CSS !== 'undefined' &&
        typeof CSS.supports === 'function' &&
        CSS.supports('color', 'color-mix(in srgb, white 50%, transparent)');
      if (supportsColorMix) {
        return `color-mix(in srgb, ${strokeColor} 15%, transparent)`;
      }
      return isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)';
    }
    if (typeof window !== 'undefined') {
      const fromVars = getComputedStyle(document.documentElement).getPropertyValue('--splash-face-fill').trim();
      if (fromVars) {
        return fromVars;
      }
    }
    return isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)';
  }, [themeContext, strokeColor, isDark]);

  // IC chip dimensions relative to 100x100 viewBox
  const chipSize = 36;
  const pinLen = 10;
  const pinSpacing = 8;
  const pinCount = 4;
  const cx = 50;
  const cy = 50;
  const half = chipSize / 2;

  // Generate pin positions for one side
  const pinOffsets = Array.from({ length: pinCount }, (_, i) => {
    const start = -(pinCount - 1) * pinSpacing / 2;
    return start + i * pinSpacing;
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="DTP Agent logo"
    >
      {isAnimated && (
        <defs>
          <style>{`
            @keyframes circuit-pulse {
              0%, 100% { opacity: 0.3; }
              50% { opacity: 0.8; }
            }
            .circuit-animated { animation: circuit-pulse 3s ease-in-out infinite; }
          `}</style>
        </defs>
      )}

      {/* IC chip body */}
      <rect
        x={cx - half}
        y={cy - half}
        width={chipSize}
        height={chipSize}
        rx={3}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="2"
      />

      {/* Pins - top */}
      {pinOffsets.map((offset, i) => (
        <line
          key={`pin-t-${i}`}
          x1={cx + offset} y1={cy - half}
          x2={cx + offset} y2={cy - half - pinLen}
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}

      {/* Pins - bottom */}
      {pinOffsets.map((offset, i) => (
        <line
          key={`pin-b-${i}`}
          x1={cx + offset} y1={cy + half}
          x2={cx + offset} y2={cy + half + pinLen}
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}

      {/* Pins - left */}
      {pinOffsets.map((offset, i) => (
        <line
          key={`pin-l-${i}`}
          x1={cx - half} y1={cy + offset}
          x2={cx - half - pinLen} y2={cy + offset}
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}

      {/* Pins - right */}
      {pinOffsets.map((offset, i) => (
        <line
          key={`pin-r-${i}`}
          x1={cx + half} y1={cy + offset}
          x2={cx + half + pinLen} y2={cy + offset}
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}

      {/* Die marker (pin 1 indicator) */}
      <circle cx={cx - half + 6} cy={cy - half + 6} r={2.5} fill={strokeColor} fillOpacity={0.4} />

      {/* Internal circuit traces */}
      <g className={isAnimated ? 'circuit-animated' : undefined} opacity={isAnimated ? undefined : 1}>
        <line x1={cx - 10} y1={cy} x2={cx} y2={cy} stroke={strokeColor} strokeWidth="1.5" strokeOpacity={0.5} />
        <line x1={cx} y1={cy} x2={cx} y2={cy - 10} stroke={strokeColor} strokeWidth="1.5" strokeOpacity={0.5} />
        <line x1={cx} y1={cy} x2={cx + 10} y2={cy + 10} stroke={strokeColor} strokeWidth="1.5" strokeOpacity={0.5} />
        <line x1={cx - 10} y1={cy} x2={cx - 10} y2={cy + 10} stroke={strokeColor} strokeWidth="1.5" strokeOpacity={0.5} />
        <line x1={cx} y1={cy - 10} x2={cx + 10} y2={cy - 10} stroke={strokeColor} strokeWidth="1.5" strokeOpacity={0.5} />
        {/* Circuit nodes */}
        <circle cx={cx} cy={cy} r={2} fill={strokeColor} fillOpacity={0.6} />
        <circle cx={cx - 10} cy={cy} r={1.5} fill={strokeColor} fillOpacity={0.4} />
        <circle cx={cx} cy={cy - 10} r={1.5} fill={strokeColor} fillOpacity={0.4} />
        <circle cx={cx + 10} cy={cy + 10} r={1.5} fill={strokeColor} fillOpacity={0.4} />
      </g>
    </svg>
  );
};
