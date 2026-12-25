# Test plan: RisoDeck (Android)

Build: local  Date: 2026-12-25  Env: Chromium mobile viewport (390x844) + Vitest

| case | flow | type | steps | expected | auto | result |
| --- | --- | --- | --- | --- | --- | --- |
| F01-H1 | Create & export graphic | happy | Home -> Studio -> Tweak Form/Color -> Export PNG | PNG download triggered, `SAVED PNG` toast, 0 console/a11y errors | e2e | pass |
| F01-E1 | Keyboard-only slider | edge | Focus TickSlider, press ArrowRight | `aria-valuenow` increases by 5 | e2e | pass |
| F01-E2 | Upload custom photo | edge | Upload PNG via library file input | Studio loads uploaded photo cleanly | e2e | pass |
| F01-N1 | Clear all effects | negative | Click Clear Effects | Layers emptied; Tweak & Clear buttons disabled | e2e | pass |
| F02-H1 | Stack multiple effects | happy | Enable stack mode, tap Optical, open Tweak Sheet | Layer count 2, layer pills `1. STENCIL` & `2. OPTICAL` visible | e2e | pass |
| F02-E1 | Deterministic PRNG seed | edge | Run `mulberry32(42)` twice | Identical scatter sequence | unit | pass |
| F03-H1 | View daily streak | happy | Seed 26 days -> tap waveform -> return | Displays `26` and 30-bar waveform, returns to Home | e2e | pass |
| F03-E1 | Consecutive vs missed day | edge | Advance streak +1 day, then +2 days | Increments to 2, resets to 1 after gap | unit | pass |
| F03-E2 | 30-day milestone unlock | edge | Seed 30 days -> open Streak screen | Secret studio note unlocked | e2e | pass |
| F04-H1 | Switch Color of the Day | happy | Tap theme pill -> pick Vermilion -> reload | Home header updates and persists across reload | e2e | pass |
| F04-E1 | WCAG AA palette contrast | edge | Check all 9 ink & 8 theme foreground/background pairs | All pairs >= 4.5:1 contrast | unit | pass |
| S06-M1 | Android Home Widget | manual | Add widget on Android launcher, switch theme in app | Widget reflects stored theme hex & streak days | manual | pending Android device |
