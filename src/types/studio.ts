export type ScreenId = 'home' | 'studio' | 'streak' | 'theme';

export type EffectType = 'halftone' | 'stencil' | 'mask' | 'cdrom' | 'duotone';

export type FormShape = 'circle' | 'square' | 'star' | 'heart' | 'bug';

export type InkColorId =
  | 'obsidian'
  | 'sky'
  | 'cobalt'
  | 'crimson'
  | 'tangerine'
  | 'forest'
  | 'violet'
  | 'magenta'
  | 'espresso';

export type ThemeColorId =
  | 'obsidian'
  | 'sky'
  | 'cobalt'
  | 'crimson'
  | 'tangerine'
  | 'forest'
  | 'violet'
  | 'magenta';

export interface EffectLayer {
  id: string;
  type: EffectType;
  enabled: boolean;
  mix: number; // 0..100
  form: FormShape;
  colorId: InkColorId;
}

export interface StreakState {
  currentDays: number;
  lastActiveDate: string | null;
  historyDates: string[];
  milestoneUnlocked: boolean;
}

export interface SavedProjectMeta {
  sampleId: string;
  seed: number;
  layers: EffectLayer[];
  updatedAt: string;
}
