import { useRef } from 'react';
import type React from 'react';

interface TickSliderProps {
  value: number;
  onChange: (val: number) => void;
  disabled?: boolean;
}

const TICK_COUNT = 15;

export function TickSlider({ value, onChange, disabled = false }: TickSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el || disabled) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    onChange(Math.round(ratio * 100));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    updateFromClientX(e.clientX);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      onChange(Math.min(100, value + 5));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      onChange(Math.max(0, value - 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      onChange(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      onChange(100);
    }
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label="Effect mix intensity"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-disabled={disabled}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onKeyDown={handleKeyDown}
      style={{
        flex: 1,
        height: 46,
        borderRadius: 'var(--radius-pill)',
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 14px',
        position: 'relative',
        touchAction: 'none',
        userSelect: 'none',
        opacity: disabled ? 0.45 : 1,
        cursor: disabled ? 'not-allowed' : 'ew-resize',
      }}
    >
      <span className="mono-label" style={{ color: 'var(--color-text-muted)', fontSize: 10 }}>
        MIX
      </span>
      <div
        style={{
          flex: 1,
          margin: '0 10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
          height: 24,
        }}
        aria-hidden="true"
      >
        {Array.from({ length: TICK_COUNT }).map((_, i) => {
          const tickPct = (i / (TICK_COUNT - 1)) * 100;
          const active = tickPct <= value;
          return (
            <span
              key={i}
              style={{
                width: 2,
                height: i % 2 === 0 ? 14 : 9,
                borderRadius: 2,
                backgroundColor: active ? 'var(--color-text)' : 'var(--color-border-input)',
                transition: 'background-color 100ms ease',
              }}
            />
          );
        })}
        <span
          style={{
            position: 'absolute',
            left: `calc(${value}% - 3px)`,
            width: 6,
            height: 22,
            borderRadius: 3,
            backgroundColor: 'var(--color-text)',
            boxShadow: '0 0 0 2px var(--color-bg)',
          }}
        />
      </div>
      <span className="mono-label" style={{ color: 'var(--color-text-muted)', fontSize: 10 }}>
        MAX
      </span>
    </div>
  );
}
