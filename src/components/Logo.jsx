import React from 'react';

export function PortivaMark({ size = 34, light = false }) {
  const bg = light ? '#ffffff' : '#081829';
  const fg = light ? '#081829' : '#ffffff';
  const accent = '#c97b18';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="3" fill={bg} />
      {/* Architectural vertical stem + vessel prow */}
      <path
        d="M10 27V9H20.4C24.1 9 26.5 11.1 26.5 14.5C26.5 17.9 24.1 20 20.4 20H14.2V27H10Z"
        fill={fg}
      />
      <rect x="14.2" y="12.6" width="5.6" height="3.8" rx="0.8" fill={bg} />
      {/* Signal Amber berth horizon rule */}
      <rect x="16.8" y="23.4" width="9.7" height="3.6" fill={accent} />
    </svg>
  );
}
