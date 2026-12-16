import React from 'react';

export function PortivaMark({ size = 38, light = false }) {
  const bg = light ? '#ffffff' : '#0b1f36';
  const strokeMain = light ? '#0b1f36' : '#ffffff';
  const accent = '#d6861e';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="8" fill={bg} />
      {/* Geometric P + forward route portal */}
      <path
        d="M12 29V11H22.2C25.9 11 28.5 13.3 28.5 16.8C28.5 20.3 25.9 22.6 22.2 22.6H16.2"
        stroke={strokeMain}
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M17 28.5H27.5M24.2 25.2L27.8 28.5L24.2 31.8"
        stroke={accent}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
