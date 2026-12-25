# Architecture: Open-Source Android Graphic Experiment Studio

## Stack

| layer | choice | why |
| --- | --- | --- |
| mobile container | Capacitor 7 (`@capacitor/android`) | Produces a genuine Gradle Android Studio project (`android/`) with native Camera, Filesystem, Share, Preferences, and Kotlin AppWidget support |
| UI framework | React 19 + TypeScript + Vite | Fast iteration, strict typing, shares identical UI & Canvas engine between Android WebView and headless Chromium E2E |
| graphics engine | HTML5 Canvas 2D + TypedArray pixel kernels | Zero native-shader driver fragmentation across Android GPUs; runs Stencil, Mask, CD-ROM, Halftone, and Glitch cleanly at interactive rates |
| persistence | `@capacitor/preferences` + `localStorage` mirror | Persists Color of the Day, 30-day streak state, and last project offline; bridges seamlessly to Android `SharedPreferences` |
| native widget | Kotlin `AppWidgetProvider` (`ColorOfDayWidgetProvider.kt`) | Renders Color of the Day + streak counter on the Android Home Screen and deep-links into the app |
| testing | Vitest + Playwright + `@axe-core/playwright` | Unit tests for pixel kernels & streak calendar math; full mobile-viewport (`390x844`) E2E + accessibility verification |
| CI/CD | GitHub Actions (`ci.yml`) | Runs unit tests, Playwright E2E, contrast/brand gates, and Android debug APK build on every push |

## Local Data Schema

Stored offline in `@capacitor/preferences` (backed by Android `SharedPreferences` `CapacitorStorage`):

- `theme_color_id`: `'obsidian' | 'cerulean' | 'cobalt' | 'vermilion' | 'amber' | 'emerald' | 'indigo' | 'rose'`
- `streak_state`: JSON `{ currentDays: number, lastActiveDate: "YYYY-MM-DD", historyDates: string[], milestoneUnlocked: boolean }`
- `last_project`: JSON `{ sourcePresetId: string | null, seed: number, layers: EffectLayer[] }`

## Screen Routes & Actions

| route / state | does | inputs | outputs | flow |
| --- | --- | --- | --- | --- |
| `/` (`S01`) | Home launcher with Color of the Day, waveform, Gallery/Camera tiles, preview | Gallery file/camera photo or sample | Navigates to `/studio` with loaded image | F01, F03, F04 |
| `/studio` (`S02`) | Live Canvas stage, effect wheel, stack mode, tick slider, export/share | Tap effect, drag mix slider, tap reroll/swap/trash/export | Composed PNG file download / share + streak increment | F01, F02 |
| `/studio` + sheet (`S03`) | Modal bottom drawer for Form shapes & 9 Color swatches | Tap Form chip or Color tile | Updates active `EffectLayer` and re-renders canvas | F01, F02 |
| `/streak` (`S04`) | Streak counter, 30-segment waveform, 30-day unlock note | Tap waveform on S01, tap CTA | Returns to `/` | F03 |
| `/theme` (`S05`) | Stacked Color of the Day deck | Tap color pill on S01, tap theme card | Updates `theme_color_id` across app & Android widget | F04 |

## The parts that bite

- **Large mobile photos**: Camera images (12MP+) would stall pixel loops if processed at full resolution; downscale working preview canvas to max 720px on the longest edge while rendering export at up to 1440px offscreen.
- **Timezone & midnight boundaries**: Streak dates use local calendar `YYYY-MM-DD` strings (`toLocalDateKey()`), never raw UTC timestamps, so midnight resets align with the user's clock.
- **Touch sliders & bottom sheet accessibility**: Both touch drag (`PointerEvents`) and keyboard arrow keys (`role="slider"`) must control the tick slider cleanly without scrolling interference.

## Build order

1. **Vertical slice**: App shell + tokens + `S01` -> `S02` with bundled sample photo, 1 working effect (`Stencil`), and PNG export.
2. **Must-haves**: Full 5-effect Canvas engine (`Halftone`, `Stencil`, `Mask`, `CD-ROM`, `Duotone`), multi-effect stacking, `S03` Tweak Drawer (5 Forms + 9 Colors), `S05` Color of the Day deck.
3. **Should-haves & Android native**: `S04` 30-day streak & secret note, reroll seed, photo swap, share sheet, Capacitor Android project + Kotlin `AppWidgetProvider`, README & MIT License for GitHub.
