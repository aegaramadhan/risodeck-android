const BAR_HEIGHTS = [
  34, 62, 44, 88, 52, 96, 40, 74, 82, 36,
  68, 92, 48, 76, 58, 90, 42, 66, 84, 38,
  72, 95, 50, 64, 78, 46, 86, 56, 70, 42,
];

interface WaveformBarProps {
  activeDays: number;
  variant?: 'compact' | 'milestone';
  activeColor?: string;
  inactiveColor?: string;
  onClick?: () => void;
}

export function WaveformBar({
  activeDays,
  variant = 'compact',
  activeColor = 'var(--color-text)',
  inactiveColor = 'rgba(245, 245, 242, 0.24)',
  onClick,
}: WaveformBarProps) {
  const clamped = Math.max(0, Math.min(30, activeDays));
  const height = variant === 'milestone' ? 48 : 30;

  const bars = (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 4,
        width: '100%',
        height,
      }}
      aria-hidden="true"
    >
      {BAR_HEIGHTS.map((pct, idx) => {
        const active = idx < clamped;
        return (
          <span
            key={idx}
            style={{
              flex: 1,
              height: `${pct}%`,
              maxWidth: 6,
              borderRadius: 999,
              backgroundColor: active ? activeColor : inactiveColor,
              transition: 'background-color 180ms ease',
            }}
          />
        );
      })}
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`Daily streak: ${clamped} of 30 days. Open streak tracker.`}
        style={{
          width: '100%',
          padding: '6px 2px',
          display: 'block',
        }}
      >
        {bars}
      </button>
    );
  }

  return bars;
}
