import React from 'react';

const NoctraMark = ({ size = 24, className = '' }) => {
  return (
    <img
      src="/noctra-logo.svg"
      width={size}
      height={size}
      alt="Noctra logo"
      className={className}
      aria-hidden="true"
    />
  );
};

export const ManusWordmark = ({ height = 32, color = 'currentColor', className = '' }) => {
  const width = height * 2.75;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 88 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <text
        x="0"
        y="22"
        fill={color}
        fontFamily="Inter, sans-serif"
        fontSize="18"
        fontWeight="700"
        letterSpacing="-0.06em"
      >
        Noctra
      </text>
    </svg>
  );
};

export default NoctraMark;
