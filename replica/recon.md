# Recon map: CMSHT (iOS -> Android Open-Source Rebuild)

Scope: Full core creative photo-mixing playground — photo intake (gallery & camera), stackable procedural graphic effects, per-effect Form/Color/Mix tweak drawer, PNG export, 30-day streak waveform & unlockable milestone, Color of the Day theme deck, and Android Home Screen widget.
For: Designers, visual artists, and Android users looking for a free, offline-first, open-source graphic experiment pocket tool on GitHub.
Date: 2026-12-25

## Sources

| # | source | URL | notes |
| --- | --- | --- | --- |
| 1 | App Store listing | https://apps.apple.com/us/app/cmsht/id6754469747 | Category Graphics & Design, v2.0, multi-effect stacking, widgets, custom color themes |
| 2 | Developer listing | https://apps.apple.com/us/developer/denis-krupin/id1848455835 | Public app metadata & release notes |
| 3 | App Store preview image | `replica/screens/S01.png` .. `S05.png` | Cropped from user-supplied App Store screenshot showing all 5 primary screens |

## Core loop

Pick or capture a photo, stack and tweak procedural graphic effects with tactile form/color controls, and export the composition as an image.

## Screens

| ID | screen | route / how to reach | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| S01 | Home / Launcher | `/` (initial screen) | Choose photo source, see Color of the Day, track streak, preview current/recent canvas | HeaderBar (mark + color pill), WaveformBar (30-bar streak), 2 ActionTiles (Gallery, Camera), CanvasPreviewCard | default (sample preview), filled (last edited canvas), streak active |
| S02 | Effect Studio | `/studio` (after picking/capturing photo or tapping preview) | Apply, stack, and mix graphic effects on the photo and export result | Overlay top actions (Trash/Clear, Download/Export), CanvasStage, Floating canvas buttons (Reroll, Swap photo), EffectWheel (circular previews + stack count badge), Bottom bar (Tweak sliders btn, TickSlider, Stack mode toggle) | empty/sample photo, single effect, multi-effect stacked, exporting, error |
| S03 | Effect Tweak Sheet | `/studio?sheet=tweak` (tap sliders icon on S02) | Customize active effect geometry (`Form`) and tint (`Color`) | Dimmed canvas backdrop, BottomSheet handle, Form chip row (Circle, Square, Star, Heart, Beetle), Color 3x3 swatch grid (9 colors) | open, form selected, color selected, effect-specific variants |
| S04 | Daily Streak & Milestone | `/streak` (tap WaveformBar on S01) | Show consecutive daily usage count toward 30-day secret message | Radial theme glow background, large numeric day counter, 30-bar WaveformBar, milestone text, full-width bottom CTA button | day 1..29 (locked), day 30+ (unlocked message), zero-streak |
| S05 | Color of the Day Picker | `/theme` (tap color pill on S01) | Pick daily app mood color applied across Home, Streak, and Widget | Overlapping stacked header cards (Black, Light Blue, Blue, Red, Orange, Green, Purple, Pink) with mark & label | list of 8 themes, active theme highlighted |
| S06 | Android Home Widget | Android Launcher Widget | Quick visual reflection of Color of the Day + streak progress & 1-tap launch | Colored widget card, streak waveform, day counter, tap-to-open intent | configured, default |

## Flows

```
F01 Create and export a graphic experiment
    S01 (tap Gallery / Camera / Preview) -> S02 (pick effect in EffectWheel) -> S03 (choose Form & Color) -> S02 (drag TickSlider mix, tap Download)
    happy path clicks: 5
    edge: camera/gallery permission denied, oversized image (>2048px) performance, clear/reset canvas confirmation, export failure

F02 Stack and randomize multiple effects
    S02 (tap Stack toggle) -> S02 (select 2+ effects, toggle layer badge, tap Reroll seed)
    happy path clicks: 4
    edge: toggling stack off keeps primary or warns, max stack order clarity, per-layer tweak selection

F03 Daily streak tracking and 30-day unlock
    S01 (tap WaveformBar) -> S04 (view streak day count & progress) -> tap CTA -> S01
    happy path clicks: 2
    edge: local calendar midnight boundary, timezone travel, consecutive day increment on export/edit, 30-day milestone unlocked state

F04 Switch Color of the Day theme
    S01 (tap color pill) -> S05 (tap desired color card) -> S01 (theme & widget updated)
    happy path clicks: 2
    edge: high-contrast text adaptation on dark vs bright theme cards, persistence across app restarts
```

## Components

| component | variants | states | used on |
| --- | --- | --- | --- |
| HeaderBar | default, themed | default, interactive | S01, S05 |
| WaveformBar | compact (S01), milestone (S04) | partial (n/30 filled), complete (30/30) | S01, S04 |
| ActionTile | gallery, camera | default, pressed, disabled | S01 |
| CircleIconButton | overlay-dark, surface-dark | default, pressed, active, disabled | S02 |
| CanvasStage | interactive, preview-only | loading, ready, rendering, error | S01, S02, S03 |
| EffectWheelItem | unselected, selected, stacked-badge | default, selected, disabled | S02 |
| TickSlider | 0..100 continuous with tick marks | idle, dragging, focused | S02 |
| TweakSheet | bottom-drawer | closed, open | S03 |
| ShapeChip | circle, square, star, heart, bug | default, selected, focus-visible | S03 |
| ColorSwatchTile | 9 named colors | default, selected, focus-visible | S03 |
| ThemeStackCard | 8 mood colors | default, active | S05 |
| PrimaryPillButton | light-on-dark | default, pressed, focus-visible | S04 |

## Inferred data model

```
ExperimentProject  id, sourceImageUri, width, height, layers (EffectLayer[]), seed, updatedAt
                   evidence: S01 bottom preview card, S02 canvas & reroll/reset buttons
                   confidence: high

EffectLayer        id, type (stencil | mask | cdrom | halftone | duotone), enabled, order,
                   mix (0..100), form (circle | square | star | heart | bug), colorId
                   evidence: S02 EffectWheel + stack badge + TickSlider, S03 Form & Color grid
                   confidence: high

StreakState        currentDays, lastActiveDate (YYYY-MM-DD local), unlockedMilestone (bool), historyDates[]
                   evidence: S04 "26 days", "After 30 days, you'll unlock a little message", 30-bar waveform
                   confidence: high

ThemePreference    colorOfDayId (black | sky | cobalt | crimson | tangerine | forest | violet | magenta)
                   evidence: S01 "COLOR OF THE DAY", S05 stacked theme cards
                   confidence: high
```

Relationships: `ExperimentProject` 1-n `EffectLayer`; `ThemePreference` drives `S01`, `S04`, `S05`, and `S06`.

## Feature matrix

See `features.csv`. Must: 11, should: 6, could: 3, skip: 2.

## Out of scope (cannot or should not be cloned)

- Original iOS-only App Store binary, WidgetKit extension, and Apple Vision Pro / macOS Silicon target (`skip` — rebuilt natively for Android).
- Original developer's brand name, twin-sparkle logo, private Telegram link, and exact 30-day personal message copy (`skip` — replaced with original open-source identity in `/replica-brand`).

## Size

Screens 6, flows 4, entities 4. Hard parts: real-time stackable pixel/canvas effects at mobile frame rates, clean Android Gallery/Camera + PNG export pipeline, and Android Home Screen widget state sync. Size: M.
