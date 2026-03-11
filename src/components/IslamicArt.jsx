import React from 'react';

// ─── Islamic Geometric SVG Pattern ────────────────────────────────────────────
export const GeometricPattern = ({ color, opacity = 0.12, patternId }) => {
  const id = patternId || `geo-${(color || '').replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id={id} x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
          <polygon points="30,2 58,16 58,44 30,58 2,44 2,16" fill="none" stroke={color} strokeWidth="0.8" />
          <polygon points="30,10 50,20 50,40 30,50 10,40 10,20" fill="none" stroke={color} strokeWidth="0.5" />
          <line x1="30" y1="2" x2="30" y2="10" stroke={color} strokeWidth="0.5" />
          <line x1="58" y1="16" x2="50" y2="20" stroke={color} strokeWidth="0.5" />
          <line x1="58" y1="44" x2="50" y2="40" stroke={color} strokeWidth="0.5" />
          <line x1="30" y1="58" x2="30" y2="50" stroke={color} strokeWidth="0.5" />
          <line x1="2" y1="44" x2="10" y2="40" stroke={color} strokeWidth="0.5" />
          <line x1="2" y1="16" x2="10" y2="20" stroke={color} strokeWidth="0.5" />
          <circle cx="30" cy="30" r="5" fill="none" stroke={color} strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
};

// ─── Ornamental Corner SVG ─────────────────────────────────────────────────────
export const OrnamentCorner = ({ color, flip = false, flipY = false, size = 80 }) => (
  <svg
    width={size} height={size} viewBox={`0 0 ${size} ${size}`}
    style={{
      transform: `scaleX(${flip ? -1 : 1}) scaleY(${flipY ? -1 : 1})`,
      position: 'absolute',
    }}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d={`M2,2 Q2,${size / 2},${size / 2},${size / 2} Q2,${size / 2},2,${size - 2}`} fill="none" stroke={color} strokeWidth="1.5" opacity="0.7" />
    <path d={`M8,2 Q8,${size * 0.42},${size / 2},${size * 0.42} Q8,${size * 0.42},8,${size * 0.75}`} fill="none" stroke={color} strokeWidth="0.8" opacity="0.5" />
    <circle cx="4" cy="4" r="3" fill={color} opacity="0.8" />
    <circle cx={size / 2} cy={size / 2} r="2" fill={color} opacity="0.6" />
    <path d="M14,2 Q20,8 14,14 Q8,8 14,2Z" fill={color} opacity="0.4" />
    <path d="M2,14 Q8,20 2,26 Q-4,20 2,14Z" fill={color} opacity="0.4" />
  </svg>
);

// ─── Crescent Moon SVG ────────────────────────────────────────────────────────
export const CrescentMoon = ({ size = 24, color = '#D4AF37' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
      fill={color}
      stroke={color}
      strokeWidth="0.5"
    />
  </svg>
);

// ─── Eight-Point Star SVG ─────────────────────────────────────────────────────
export const EightPointStar = ({ size = 16, color = '#D4AF37', filled = true }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
    <polygon
      points="8,1 9.5,6.5 15,8 9.5,9.5 8,15 6.5,9.5 1,8 6.5,6.5"
      fill={filled ? color : 'none'}
      stroke={color}
      strokeWidth="0.8"
    />
  </svg>
);

// ─── Ornamental Divider ─────────────────────────────────────────────────────────
export const OrnamentalDivider = ({ color, width = 200 }) => (
  <svg width={width} height="16" viewBox={`0 0 ${width} 16`} xmlns="http://www.w3.org/2000/svg">
    <line x1="0" y1="8" x2={width / 2 - 20} y2="8" stroke={color} strokeWidth="0.8" opacity="0.6" />
    <polygon points={`${width / 2 - 12},8 ${width / 2 - 6},4 ${width / 2},8 ${width / 2 - 6},12`} fill={color} opacity="0.8" />
    <circle cx={width / 2} cy="8" r="2.5" fill={color} />
    <polygon points={`${width / 2 + 12},8 ${width / 2 + 6},4 ${width / 2},8 ${width / 2 + 6},12`} fill={color} opacity="0.8" />
    <line x1={width / 2 + 20} y1="8" x2={width} y2="8" stroke={color} strokeWidth="0.8" opacity="0.6" />
  </svg>
);

// ─── Upload Icon ──────────────────────────────────────────────────────────────
export const UploadIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);
