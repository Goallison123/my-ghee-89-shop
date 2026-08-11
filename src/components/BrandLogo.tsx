import React, { useId } from 'react';

interface BrandLogoProps {
  className?: string;
  variant?: 'compact' | 'full';
  style?: React.CSSProperties;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = "h-10 sm:h-12 w-auto",
  variant = 'compact',
  style
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const goldGradientId = `highContrastGold_${uid}`;
  const accentGradientId = `highContrastAccent_${uid}`;
  const crispFilterId = `crispBlackOutline_${uid}`;

  // Compact viewBox (170 120 460 210) crops empty padding while ensuring strokes/shadows are fully visible
  const viewBox = variant === 'compact' ? "170 120 460 210" : "0 0 800 450";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      className={`inline-block ${className}`}
      style={style}
    >
      <defs>
        {/* High-Contrast Gold Gradient */}
        <linearGradient id={goldGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2A3" />
          <stop offset="45%" stopColor="#E5C158" />
          <stop offset="100%" stopColor="#8F6A10" />
        </linearGradient>

        {/* High-Contrast Accent Gradient */}
        <linearGradient id={accentGradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFF5CC" />
          <stop offset="100%" stopColor="#FFD700" />
        </linearGradient>

        {/* Multi-layered shadow to create sharp black outlines/ends and depth */}
        <filter id={crispFilterId} x="-20%" y="-20%" width="140%" height="140%">
          {/* Sharp dark outline effect */}
          <feDropShadow dx="0" dy="0" stdDeviation="1.2" floodColor="#000000" floodOpacity="1" />
          <feDropShadow dx="1" dy="1" stdDeviation="0.5" floodColor="#000000" floodOpacity="1" />
          <feDropShadow dx="-1" dy="-1" stdDeviation="0.5" floodColor="#000000" floodOpacity="1" />
          {/* Softer drop shadow for overall visibility */}
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#000000" floodOpacity="0.6" />
        </filter>
      </defs>

      {/* Clean Text Elements Group with Black Outlines */}
      <g filter={`url(#${crispFilterId})`} transform="translate(0, -15)">

        {/* Main Typography Group */}
        <text
          x="400"
          y="210"
          fontFamily="'Playfair Display', 'Cinzel', 'Georgia', serif"
          fontSize="68"
          fontWeight="900"
          fill={`url(#${goldGradientId})`}
          textAnchor="middle"
          letterSpacing="3"
          stroke="#000000"
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          MY8<tspan fontSize="40" dy="-23" fontFamily="'Cinzel', 'Georgia', serif" fontWeight="700">⁹</tspan>
        </text>

        {/* Subtitle / Shop Label */}
        <text
          x="400"
          y="275"
          fontFamily="'Montserrat', 'Helvetica Neue', 'Arial', sans-serif"
          fontSize="18"
          fontWeight="600"
          fill={`url(#${accentGradientId})`}
          textAnchor="middle"
          letterSpacing="12"
          opacity="1"
          stroke="#000000"
          strokeWidth="1"
          strokeLinejoin="round"
        >
          GHEE SHOP
        </text>

        {/* Divider Line with Dark Outline */}
        <g transform="translate(400, 305)">
          <line x1="-55" y1="0" x2="55" y2="0" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
          <line x1="-55" y1="0" x2="55" y2="0" stroke={`url(#${goldGradientId})`} strokeWidth="1.5" opacity="1" />
          <circle cx="0" cy="0" r="3.5" fill="#000000" />
          <circle cx="0" cy="0" r="2" fill={`url(#${goldGradientId})`} />
        </g>

      </g>
    </svg>
  );
};
