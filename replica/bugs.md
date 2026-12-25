# Bugs Log

### BUG-001: Ice Cyan ink swatch fails WCAG AA 4.5:1 text contrast

- Severity: S3
- Flow / case: F04 / F04-E1
- Screen: S03
- Build: a76ecae  Browser / device: Vitest palette audit

Steps
1. Open Tweak Sheet (S03) and inspect `Ice Cyan` (`#0284c7`) with `#ffffff` label.

Expected: Contrast ratio >= 4.5:1 (WCAG AA normal text).
Actual: Contrast ratio measured 4.095:1.
Evidence: `src/__tests__/streakAndEngine.test.ts` failure output.
Suspected cause: `#0284c7` lightness is too bright for white text.
Status: fixed (darkened `Ice Cyan` to `#0369a1`, >= 5.8:1 contrast)

### BUG-002: Vitest attempts to execute Playwright E2E spec

- Severity: S3
- Flow / case: Test runner setup
- Screen: N/A
- Build: a76ecae  Browser / device: Vitest 3.2.7

Steps
1. Run `npm run test:unit`.

Expected: Vitest runs only unit tests under `src/`.
Actual: Vitest collected `e2e/flows.spec.ts` and threw `Playwright Test did not expect test.describe() to be called here`.
Evidence: `npm run test:unit` exit code 1.
Suspected cause: Missing `test.include` filter in `vite.config.ts`.
Status: fixed (configured `test.include: ['src/**/*.test.ts']` in `vite.config.ts`)

### BUG-003: WCAG 2.5.3 label-content-name-mismatch on Home & Theme cards

- Severity: S3
- Flow / case: F01 / F04
- Screen: S01, S05
- Build: a76ecae  Browser / device: Chromium 390x844 (`@axe-core/playwright`)

Steps
1. Run Axe audit on `S01` and `S05`.

Expected: Zero critical/serious Axe violations.
Actual: `aria-label` replaced visible button text without containing it (`Active color of the day...`, `Open current experiment...`, `Select X theme`).
Evidence: Playwright `@axe-core/playwright` violation `label-content-name-mismatch`.
Suspected cause: Over-custom `aria-label` strings diverging from visible button labels.
Status: fixed (removed divergent `aria-label`s so accessible name matches visible text)

### BUG-004: Arctic Cyan muted subtitle fails WCAG 1.4.3 color contrast

- Severity: S3
- Flow / case: F04
- Screen: S05
- Build: a76ecae  Browser / device: Chromium 390x844 (`@axe-core/playwright`)

Steps
1. Open `S05` Theme Picker and run Axe color-contrast check.

Expected: All theme card subtitles meet >= 4.5:1 contrast.
Actual: `COLOR OF THE DAY` (`#e0f2fe`) on `Arctic Cyan` (`#0277bd`) measured 4.18:1.
Evidence: Playwright `@axe-core/playwright` violation `color-contrast`.
Suspected cause: `#0277bd` + `#e0f2fe` pair fell below 4.5:1.
Status: fixed (updated `Arctic Cyan` to `#0369a1` with `#f0f9ff` muted text, >= 5.5:1 contrast)
