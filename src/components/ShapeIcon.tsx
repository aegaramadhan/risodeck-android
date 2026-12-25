import type { FormShape } from '../types/studio';

interface ShapeIconProps {
  shape: FormShape;
  size?: number;
}

export function ShapeIcon({ shape, size = 20 }: ShapeIconProps) {
  switch (shape) {
    case 'circle':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
    case 'square':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" />
        </svg>
      );
    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3l2.7 5.7 6.3.8-4.6 4.4 1.1 6.2L12 17.1 6.5 20.1l1.1-6.2L3 9.5l6.3-.8L12 3z" />
        </svg>
      );
    case 'heart':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 20.5s-7.5-4.6-9.2-9.1C1.7 8.4 3.6 5 7 5c1.9 0 3.7 1 5 2.7C13.3 6 15.1 5 17 5c3.4 0 5.3 3.4 4.2 6.4-1.7 4.5-9.2 9.1-9.2 9.1z" />
        </svg>
      );
    case 'bug':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <ellipse cx="12" cy="13.5" rx="4.5" ry="6" fill="currentColor" stroke="none" />
          <circle cx="12" cy="6.2" r="2.2" fill="currentColor" stroke="none" />
          <path d="M7.5 10.5L4 8M7.5 13.5H3.5M7.5 16.5L4.5 19M16.5 10.5L20 8M16.5 13.5H20.5M16.5 16.5L19.5 19" />
        </svg>
      );
  }
}
