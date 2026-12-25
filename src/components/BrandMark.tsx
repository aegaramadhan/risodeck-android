interface BrandMarkProps {
  color?: string;
  size?: number;
}

export function BrandMark({ color = 'currentColor', size = 34 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="30" height="30" rx="8" stroke={color} strokeWidth="2.2" />
      <circle cx="18" cy="18" r="7" stroke={color} strokeWidth="2.2" />
      <path d="M18 6V11M18 25V30M6 18H11M25 18H30" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
