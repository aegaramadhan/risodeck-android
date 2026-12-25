interface BrandMarkProps {
  color?: string;
  size?: number;
}

/**
 * RisoDeck emblem: two offset print-plate layers with a registration crosshair.
 */
export function BrandMark({ color = 'currentColor', size = 34 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="17" height="17" rx="4" fill="#0f766e" stroke={color} strokeWidth="2" />
      <rect x="14" y="14" width="18" height="18" rx="4" fill="#0a0a0c" stroke={color} strokeWidth="2.2" />
      <path d="M23 19V27M19 23H27" stroke="#2dd4bf" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
