# Component Specs

## HeaderBar
  variants  default (Home), compact (Theme stack card)
  sizes     height 56px, horizontal padding 16px
  states    default, focus-visible on theme pill
  tokens    bg dynamic theme color or --color-bg, text adaptive contrast
  a11y      header landmark, theme button has aria-label announcing active Color of the Day
  used on   S01, S05

## WaveformBar
  variants  compact (30px height, 28 bars), milestone (48px height, 30 bars)
  sizes     full-width inside 16px margin
  states    partial (n/30 active bars bright, remaining dimmed), complete (30/30)
  tokens    active bar --color-text, inactive bar rgba(255,255,255,0.22), radius pill
  a11y      button role on S01 with aria-label "Daily streak: X of 30 days"
  used on   S01, S04

## ActionTile
  variants  gallery, camera
  sizes     flex 1, min-height 156px, padding 16px
  states    default, hover/pressed (scale 0.98), focus-visible (2px ring --color-accent-readable), disabled
  tokens    bg --color-card-light, text --color-text-on-light, radius --radius-lg, font mono xs uppercase
  a11y      real <button>, descriptive label + decorative Lucide icon (aria-hidden)
  used on   S01

## CircleIconButton
  variants  overlay-dark (on canvas), surface-dark (toolbar)
  sizes     md 42px, lg 48px
  states    default, active (highlighted border), focus-visible, disabled
  tokens    bg rgba(20,20,24,0.82) or --color-surface, border --color-border, radius pill
  a11y      real <button>, mandatory aria-label
  used on   S02

## CanvasStage
  variants  interactive (S02), preview-card (S01)
  sizes     rounded-lg container, responsive aspect fill
  states    loading, ready, rendering, error
  tokens    bg --color-surface, radius --radius-lg, shadow --shadow-card
  a11y      canvas with aria-label describing loaded photo and active stacked effects
  used on   S01, S02, S03

## EffectWheelItem
  variants  unselected, selected, stacked-active
  sizes     68px circular thumbnail + 12px mono label
  states    default, selected (2px white ring + order badge), focus-visible
  tokens    bg --color-surface-elevated, font mono xs uppercase
  a11y      real <button> with aria-pressed state
  used on   S02

## TickSlider
  variants  mix (0..100)
  sizes     height 44px, flex-1 inside pill housing
  states    idle, dragging, focus-visible
  tokens    bg --color-surface, ticks --color-text-muted, thumb --color-text, radius pill
  a11y      role="slider", aria-valuemin=0, aria-valuemax=100, aria-valuenow, arrow key support
  used on   S02

## TweakSheet
  variants  bottom-drawer
  sizes     max-width 430px, bottom-aligned, radius-lg top corners
  states    closed, open
  tokens    bg --color-bg, border --color-border, shadow --shadow-pop
  a11y      role="dialog", aria-modal="true", Escape closes, backdrop tap closes
  used on   S03

## ShapeChip
  variants  circle, square, star, heart, bug
  sizes     52px x 48px rounded rect
  states    default, selected (2px solid --color-text), focus-visible
  tokens    bg --color-surface, radius --radius-sm
  a11y      real <button>, aria-pressed, descriptive aria-label
  used on   S03

## ColorSwatchTile
  variants  9 named ink colors (Obsidian, Sky, Cobalt, Crimson, Tangerine, Forest, Violet, Magenta, Espresso)
  sizes     3-column grid, min-height 44px
  states    default, selected (2px solid white outer ring), focus-visible
  tokens    radius --radius-sm, font mono xs uppercase with guaranteed >=4.5:1 text contrast
  a11y      real <button>, aria-pressed, color name visible text
  used on   S03

## ThemeStackCard
  variants  8 mood colors
  sizes     overlapping stacked cards, min-height 88px each
  states    default, active (badge indicator), focus-visible
  tokens    radius --radius-lg, border top highlight
  a11y      real <button> with aria-pressed and accessible theme name
  used on   S05

## PrimaryPillButton
  variants  light-on-dark
  sizes     full width, height 52px
  states    default, pressed, focus-visible, disabled
  tokens    bg --color-card-light, text --color-text-on-light, radius --radius-md, font mono sm/700
  a11y      real <button>, visible focus ring
  used on   S04
