import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import path from 'node:path';

const CLONE_SCREENS_DIR = path.resolve(process.cwd(), 'replica', 'clone-screens');

async function assertCleanA11y(page: Page, screenName: string) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (v) => v.impact === 'critical' || v.impact === 'serious'
  );
  expect(serious, `Axe violations on ${screenName}`).toEqual([]);
}

test.describe('RisoDeck E2E & Accessibility Suite', () => {
  test('F01 + F02: Home -> Studio -> Stack effects -> Tweak -> Mix -> Export PNG', async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const badResponses: number[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      if (res.status() >= 500) badResponses.push(res.status());
    });

    await page.goto('/');
    await expect(page.getByRole('button', { name: /open current experiment in studio/i })).toBeVisible();
    await assertCleanA11y(page, 'S01 Home');

    // Capture S01 screenshot for visual layout diff
    await page.screenshot({ path: path.join(CLONE_SCREENS_DIR, 'S01.png') });

    // Enter Studio (S02)
    await page.getByRole('button', { name: /open current experiment in studio/i }).click();
    await expect(page.getByRole('slider', { name: /effect mix intensity/i })).toBeVisible();
    await assertCleanA11y(page, 'S02 Studio');
    await page.screenshot({ path: path.join(CLONE_SCREENS_DIR, 'S02.png') });

    // Open Tweak Sheet (S03)
    await page.getByRole('button', { name: /tweak form and color/i }).click();
    await expect(page.getByRole('dialog', { name: /tweak effect form and color/i })).toBeVisible();
    await assertCleanA11y(page, 'S03 Tweak Sheet');
    await page.screenshot({ path: path.join(CLONE_SCREENS_DIR, 'S03.png') });

    // Select Star form & Ultramarine color, close via Escape
    await page.getByRole('button', { name: 'Form: Star' }).click();
    await page.getByRole('button', { name: 'Color: Ultramarine' }).click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    // Keyboard adjust Mix slider
    const slider = page.getByRole('slider', { name: /effect mix intensity/i });
    const before = Number(await slider.getAttribute('aria-valuenow'));
    await slider.focus();
    await page.keyboard.press('ArrowRight');
    const after = Number(await slider.getAttribute('aria-valuenow'));
    expect(after).toBe(Math.min(100, before + 5));

    // F02: Enable Multi-Effect Stack mode & add OPTICAL layer
    await page.getByRole('button', { name: /multi-effect stack mode/i }).click();
    await page.getByRole('button', { name: /optical/i }).click();
    await page.getByRole('button', { name: /tweak form and color/i }).click();
    await expect(page.getByRole('button', { name: /1\. stencil/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /2\. optical/i })).toBeVisible();
    await page.keyboard.press('Escape');

    // Reroll seed & cycle sample photo
    await page.getByRole('button', { name: /randomize pattern layout/i }).click();
    await page.getByRole('button', { name: /switch sample photo/i }).click();

    // Export PNG and verify browser download fires cleanly
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: /export png image/i }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^risodeck-\d+\.png$/);
    await expect(page.getByText('SAVED PNG')).toBeVisible();

    // Clear active effects -> disables Tweak & Clear buttons cleanly
    await page.getByRole('button', { name: /clear active effects/i }).click();
    await expect(page.getByRole('button', { name: /tweak form and color/i })).toBeDisabled();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(badResponses).toEqual([]);
  });

  test('F01-E2: Upload a custom image via library input', async ({ page }) => {
    await page.goto('/');
    // Upload S01.png as a test photo into library file input
    const fileInput = page.getByLabel('Upload photo from library');
    await fileInput.setInputFiles(path.join(process.cwd(), 'replica', 'screens', 'S01.png'));
    await expect(page.getByRole('slider', { name: /effect mix intensity/i })).toBeVisible();
  });

  test('F03: Streak tracker displays progress and 30-day unlocked state', async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem(
        'risodeck_streak_state',
        JSON.stringify({
          currentDays: 26,
          lastActiveDate: '2026-12-25',
          historyDates: [],
          milestoneUnlocked: false,
        })
      );
    });
    await page.goto('/');
    await page.getByRole('button', { name: /daily streak: 26 of 30 days/i }).click();
    await expect(page.getByText('26', { exact: true })).toBeVisible();
    await expect(page.getByText(/reach 30 consecutive days/i)).toBeVisible();
    await assertCleanA11y(page, 'S04 Streak');
    await page.screenshot({ path: path.join(CLONE_SCREENS_DIR, 'S04.png') });

    await page.getByRole('button', { name: /back to workspace/i }).click();
    await expect(page.getByRole('button', { name: /select a photo from your library/i })).toBeVisible();

    // Verify 30-day unlocked note
    await page.evaluate(() => {
      window.localStorage.setItem(
        'risodeck_streak_state',
        JSON.stringify({
          currentDays: 30,
          lastActiveDate: '2026-12-25',
          historyDates: [],
          milestoneUnlocked: true,
        })
      );
    });
    await page.reload();
    await page.getByRole('button', { name: /daily streak: 30 of 30 days/i }).click();
    await expect(page.getByText(/30-day milestone unlocked/i)).toBeVisible();
  });

  test('F04: Switch Color of the Day theme and persist across reload', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /active color of the day/i }).click();
    await expect(page.getByRole('heading', { name: /pick a color of the day/i })).toBeVisible();
    await assertCleanA11y(page, 'S05 Theme Picker');
    await page.screenshot({ path: path.join(CLONE_SCREENS_DIR, 'S05.png') });

    await page.getByRole('button', { name: /select vermilion theme/i }).click();
    await expect(page.getByRole('button', { name: /active color of the day: vermilion/i })).toBeVisible();

    await page.reload();
    await expect(page.getByRole('button', { name: /active color of the day: vermilion/i })).toBeVisible();
  });
});
