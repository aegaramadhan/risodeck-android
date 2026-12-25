import { Preferences } from '@capacitor/preferences';
import type { SavedProjectMeta, StreakState, ThemeColorId } from '../types/studio';

const THEME_KEY = 'pocketfx_theme_color';
const STREAK_KEY = 'pocketfx_streak_state';
const PROJECT_KEY = 'pocketfx_last_project';

/** Returns local calendar date formatted as YYYY-MM-DD. */
export function toLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function daysBetweenLocal(a: string, b: string): number {
  const [ay, am, ad] = a.split('-').map(Number);
  const [by, bm, bd] = b.split('-').map(Number);
  const da = new Date(ay, am - 1, ad).getTime();
  const db = new Date(by, bm - 1, bd).getTime();
  return Math.round((db - da) / 86_400_000);
}

export const DEFAULT_STREAK: StreakState = {
  currentDays: 1,
  lastActiveDate: null,
  historyDates: [],
  milestoneUnlocked: false,
};

export function advanceStreakForToday(prev: StreakState, todayKey = toLocalDateKey()): StreakState {
  if (prev.lastActiveDate === todayKey) {
    return {
      ...prev,
      milestoneUnlocked: prev.currentDays >= 30,
    };
  }
  let nextDays = 1;
  if (prev.lastActiveDate) {
    const diff = daysBetweenLocal(prev.lastActiveDate, todayKey);
    if (diff === 1) {
      nextDays = prev.currentDays + 1;
    } else if (diff <= 0) {
      nextDays = prev.currentDays;
    }
  }
  const history = prev.historyDates.includes(todayKey)
    ? prev.historyDates
    : [...prev.historyDates.slice(-29), todayKey];

  return {
    currentDays: nextDays,
    lastActiveDate: todayKey,
    historyDates: history,
    milestoneUnlocked: nextDays >= 30,
  };
}

async function readPref(key: string): Promise<string | null> {
  try {
    const { value } = await Preferences.get({ key });
    if (value !== null) return value;
  } catch {
    // Fallback to localStorage on web contexts
  }
  return window.localStorage.getItem(key);
}

async function writePref(key: string, value: string): Promise<void> {
  window.localStorage.setItem(key, value);
  try {
    await Preferences.set({ key, value });
  } catch {
    // Ignore when running purely in browser
  }
}

export async function loadThemeColor(): Promise<ThemeColorId> {
  const val = await readPref(THEME_KEY);
  return (val as ThemeColorId) || 'obsidian';
}

export async function saveThemeColor(id: ThemeColorId): Promise<void> {
  await writePref(THEME_KEY, id);
}

export async function loadStreakState(): Promise<StreakState> {
  const raw = await readPref(STREAK_KEY);
  if (!raw) {
    const seeded = advanceStreakForToday(DEFAULT_STREAK);
    await saveStreakState(seeded);
    return seeded;
  }
  try {
    const parsed = JSON.parse(raw) as StreakState;
    return parsed;
  } catch {
    return DEFAULT_STREAK;
  }
}

export async function saveStreakState(state: StreakState): Promise<void> {
  await writePref(STREAK_KEY, JSON.stringify(state));
}

export async function loadLastProject(): Promise<SavedProjectMeta | null> {
  const raw = await readPref(PROJECT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SavedProjectMeta;
  } catch {
    return null;
  }
}

export async function saveLastProject(meta: SavedProjectMeta): Promise<void> {
  await writePref(PROJECT_KEY, JSON.stringify(meta));
}
