import type { EffectLayer, EffectType, FormShape, InkColorId, ThemeColorId } from '../types/studio';

export interface InkColorDef {
  id: InkColorId;
  label: string;
  hex: string;
  textHex: string;
}

export interface ThemeColorDef {
  id: ThemeColorId;
  label: string;
  bgHex: string;
  textHex: string;
  mutedTextHex: string;
  glowHex: string;
}

export interface EffectDef {
  type: EffectType;
  label: string;
  description: string;
  defaultForm: FormShape;
  defaultColor: InkColorId;
}

// Placeholder palette colors — finalized and contrast-checked during brand step.
export const INK_COLORS: InkColorDef[] = [
  { id: 'obsidian', label: 'Ink Black', hex: '#141418', textHex: '#f5f5f2' },
  { id: 'sky', label: 'Ice Cyan', hex: '#0284c7', textHex: '#ffffff' },
  { id: 'cobalt', label: 'Ultramarine', hex: '#2f45c9', textHex: '#ffffff' },
  { id: 'crimson', label: 'Signal Red', hex: '#c81e1e', textHex: '#ffffff' },
  { id: 'tangerine', label: 'Solar Amber', hex: '#c2410c', textHex: '#ffffff' },
  { id: 'forest', label: 'Moss Green', hex: '#15803d', textHex: '#ffffff' },
  { id: 'violet', label: 'Electric Iris', hex: '#6d28d9', textHex: '#ffffff' },
  { id: 'magenta', label: 'Hyper Rose', hex: '#be185d', textHex: '#ffffff' },
  { id: 'espresso', label: 'Raw Umber', hex: '#57361c', textHex: '#ffffff' },
];

export const THEME_COLORS: ThemeColorDef[] = [
  {
    id: 'obsidian',
    label: 'Matte Black',
    bgHex: '#0a0a0c',
    textHex: '#f5f5f2',
    mutedTextHex: '#a1a1aa',
    glowHex: '#3b5bdb',
  },
  {
    id: 'sky',
    label: 'Arctic Cyan',
    bgHex: '#0277bd',
    textHex: '#ffffff',
    mutedTextHex: '#e0f2fe',
    glowHex: '#0284c7',
  },
  {
    id: 'cobalt',
    label: 'Deep Cobalt',
    bgHex: '#2f45c9',
    textHex: '#ffffff',
    mutedTextHex: '#e0e7ff',
    glowHex: '#3b5bdb',
  },
  {
    id: 'crimson',
    label: 'Vermilion',
    bgHex: '#c81e1e',
    textHex: '#ffffff',
    mutedTextHex: '#fee2e2',
    glowHex: '#dc2626',
  },
  {
    id: 'tangerine',
    label: 'Burnt Ochre',
    bgHex: '#c2410c',
    textHex: '#ffffff',
    mutedTextHex: '#ffedd5',
    glowHex: '#ea580c',
  },
  {
    id: 'forest',
    label: 'Pine Green',
    bgHex: '#15803d',
    textHex: '#ffffff',
    mutedTextHex: '#dcfce7',
    glowHex: '#16a34a',
  },
  {
    id: 'violet',
    label: 'Ultraviolet',
    bgHex: '#6d28d9',
    textHex: '#ffffff',
    mutedTextHex: '#ede9fe',
    glowHex: '#7c3aed',
  },
  {
    id: 'magenta',
    label: 'Neon Plum',
    bgHex: '#be185d',
    textHex: '#ffffff',
    mutedTextHex: '#fce7f3',
    glowHex: '#db2777',
  },
];

export const EFFECT_DEFINITIONS: EffectDef[] = [
  {
    type: 'halftone',
    label: 'DOT MATRIX',
    description: 'Shape-sampled halftone grid',
    defaultForm: 'circle',
    defaultColor: 'cobalt',
  },
  {
    type: 'stencil',
    label: 'STENCIL',
    description: 'High-contrast ink & cutout stamps',
    defaultForm: 'bug',
    defaultColor: 'crimson',
  },
  {
    type: 'mask',
    label: 'CUTOUT',
    description: 'Geometric shape aperture masks',
    defaultForm: 'star',
    defaultColor: 'forest',
  },
  {
    type: 'cdrom',
    label: 'OPTICAL',
    description: 'Iridescent disc & prism sweep',
    defaultForm: 'circle',
    defaultColor: 'violet',
  },
  {
    type: 'duotone',
    label: 'RISO INK',
    description: 'Two-tone risograph grain print',
    defaultForm: 'square',
    defaultColor: 'tangerine',
  },
];

export const FORM_SHAPES: { id: FormShape; label: string }[] = [
  { id: 'circle', label: 'Circle' },
  { id: 'square', label: 'Square' },
  { id: 'star', label: 'Star' },
  { id: 'heart', label: 'Heart' },
  { id: 'bug', label: 'Beetle' },
];

export function getInkColor(id: InkColorId): InkColorDef {
  return INK_COLORS.find((c) => c.id === id) ?? INK_COLORS[0];
}

export function getThemeColor(id: ThemeColorId): ThemeColorDef {
  return THEME_COLORS.find((c) => c.id === id) ?? THEME_COLORS[0];
}

export function createDefaultLayer(type: EffectType = 'stencil'): EffectLayer {
  const def = EFFECT_DEFINITIONS.find((d) => d.type === type) ?? EFFECT_DEFINITIONS[1];
  return {
    id: `${type}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    enabled: true,
    mix: 78,
    form: def.defaultForm,
    colorId: def.defaultColor,
  };
}
