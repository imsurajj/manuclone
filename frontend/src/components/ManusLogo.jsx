import React from 'react';

const ManusLogo = ({ size = 32, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Manus hand/OK gesture icon */}
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Index finger curving to thumb forming O */}
        <path d="M50 15 C45 15, 38 20, 36 28 C34 36, 38 42, 44 44 C40 44, 36 42, 34 38" />
        <path d="M50 15 C55 15, 62 20, 64 28 C66 36, 62 42, 56 44 C60 44, 64 42, 66 38" />
        {/* Circle formed by thumb and index */}
        <ellipse cx="50" cy="32" rx="12" ry="14" />
        {/* Three fingers extending up */}
        <path d="M56 44 C56 44, 58 56, 58 65" />
        <path d="M64 38 C66 42, 68 56, 67 65" />
        <path d="M70 42 C73 46, 75 56, 74 65" />
        {/* Palm */}
        <path d="M44 44 C42 50, 40 58, 42 65 C42 70, 46 75, 50 78 C54 81, 65 80, 72 76 C78 72, 78 68, 74 65" />
        {/* Sparkle/excitement lines at top */}
        <line x1="50" y1="5" x2="50" y2="10" />
        <line x1="40" y1="8" x2="43" y2="12" />
        <line x1="60" y1="8" x2="57" y2="12" />
      </g>
    </svg>
  );
};

export default ManusLogo;
