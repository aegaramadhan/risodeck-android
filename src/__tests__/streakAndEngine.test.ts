import { describe, expect, it } from 'vitest';
import { createDefaultLayer, INK_COLORS, THEME_COLORS } from '../data/palettes';
import { mulberry32 } from '../engine/fxEngine';
import { advanceStreakForToday, daysBetweenLocal, DEFAULT_STREAK, toLocalDateKey } from '../services/storage';

function luminance(hex: string): number {
  const clean = hex.replace('#', '');
  const rgb = [0, 2, 4].map((i) => {
    const c = parseInt(clean.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrastRatio(fg: string, bg: string): number {
  const la = luminance(fg);
  const lb = luminance(bg);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

describe('Streak calendar math', () => {
  it('increments on consecutive local day and stays idempotent on same day', () => {
    const day1 = advanceStreakForToday(DEFAULT_STREAK, '2026-12-20');
    expect(day1.currentDays).toBe(1);
    const sameDay = advanceStreakForToday(day1, '2026-12-20');
    expect(sameDay.currentDays).toBe(1);
    const day2 = advanceStreakForToday(sameDay, '2026-12-21');
    expect(day2.currentDays).toBe(2);
  });

  it('resets to 1 after a missed day and unlocks milestone at day 30', () => {
    const gap = advanceStreakForToday(
      { currentDays: 12, lastActiveDate: '2026-12-10', historyDates: [], milestoneUnlocked: false },
      '2026-12-12'
    );
    expect(gap.currentDays).toBe(1);

    const day30 = advanceStreakForToday(
      { currentDays: 29, lastActiveDate: '2026-12-24', historyDates: [], milestoneUnlocked: false },
      '2026-12-25'
    );
    expect(day30.currentDays).toBe(30);
    expect(day30.milestoneUnlocked).toBe(true);
  });

  it('computes exact local date difference and formatting', () => {
    expect(daysBetweenLocal('2026-12-24', '2026-12-25')).toBe(1);
    expect(toLocalDateKey(new Date(2026, 11, 25))).toBe('2026-12-25');
  });
});

describe('Engine PRNG and palette accessibility', () => {
  it('produces deterministic random sequence per seed', () => {
    const a = mulberry32(42);
    const b = mulberry32(42);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it('creates valid default layers', () => {
    const layer = createDefaultLayer('stencil');
    expect(layer.type).toBe('stencil');
    expect(layer.enabled).toBe(true);
    expect(layer.mix).toBeGreaterThan(0);
  });

  it('guarantees WCAG AA >= 4.5:1 on all 9 ink swatches and 8 theme headers', () => {
    for (const ink of INK_COLORS) {
      expect(contrastRatio(ink.textHex, ink.hex), `Ink ${ink.id}`).toBeGreaterThanOrEqual(4.5);
    }
    for (const theme of THEME_COLORS) {
      expect(contrastRatio(theme.textHex, theme.bgHex), `Theme ${theme.id}`).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(theme.mutedTextHex, theme.bgHex), `Theme muted ${theme.id}`).toBeGreaterThanOrEqual(4.5);
    }
  });
});
