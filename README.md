# RisoDeck (Android)

Open-source Android graphic experiment studio for stacking, mixing, and tweaking procedural print and optical photo effects offline.

## Features

- **Photo Intake**: Pick from Android gallery, capture directly from camera, or experiment immediately with bundled procedural scenes.
- **Stackable Graphic Effects**: Combine `DOT MATRIX`, `STENCIL`, `CUTOUT`, `OPTICAL`, and `RISO INK` in any order with per-layer mix control (`MIX` -> `MAX`).
- **Tactile Form & Color Drawer**: Customize each layer with 5 geometric forms (`Circle`, `Square`, `Star`, `Heart`, `Beetle`) and 9 WCAG-checked ink colors.
- **30-Day Streak Waveform**: Track daily creative sessions locally (`YYYY-MM-DD`) and unlock a 30-day milestone note.
- **Color of the Day & Home Widget**: Switch between 8 full-bleed mood themes synced across the app and the native Android `MoodWidgetProvider` home-screen widget.
- **PNG Export & Share**: Save composed high-resolution PNG files locally or share via the Android share sheet.

## Tech Stack

- **UI & Graphics Engine**: React 19, TypeScript, Vite, HTML5 Canvas 2D pixel & vector pipeline
- **Android Runtime**: Capacitor 7 (`@capacitor/android`, `@capacitor/camera`, `@capacitor/filesystem`, `@capacitor/preferences`, `@capacitor/share`)
- **Native Widget**: `MoodWidgetProvider.java` (`AppWidgetProvider` reading `CapacitorStorage`)
- **Testing**: Vitest unit tests + Playwright E2E + `@axe-core/playwright` accessibility scans

## Local Development

```bash
npm install
npm run dev
```

## Testing & Quality Gates

```bash
npm run test:unit
npm run test:e2e
```

## Building the Android APK

Requires JDK 17+ and Android SDK (or run via `.github/workflows/ci.yml`):

```bash
npm run cap:sync
cd android
./gradlew assembleDebug
```

The debug APK will be written to `android/app/build/outputs/apk/debug/app-debug.apk`.
