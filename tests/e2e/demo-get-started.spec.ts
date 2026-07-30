import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

/**
 * Implements TC-DEMO-001-01 from docs/test-design/test-cases/DEMO-001-test-cases.md.
 *
 * Each test.step() below is written to match a numbered step in that test case,
 * on purpose — that 1:1 mapping is what "traceable automation" looks like in this
 * boilerplate. When you write your first real test, keep that mapping.
 *
 * This targets the public Playwright docs site so it runs green with zero setup
 * beyond `npx playwright install`. Replace it with your own app once you're ready —
 * see the README's "Your first real feature" section.
 *
 * Tagged @smoke — this is the fast, always-run safety-net suite the
 * qa-smart-ci workflow falls back to when the diff-based test selection has
 * low confidence in what else to run. See the test-impact-analysis skill.
 */
test.describe('Playwright homepage — Get started flow', () => {
  test('TC-DEMO-001-01: visitor can reach the Installation guide from the homepage', { tag: '@smoke' }, async ({ page }) => {
    const homePage = new HomePage(page);

    await test.step('Navigate to the Playwright homepage', async () => {
      await homePage.goto();
    });

    await test.step('Confirm the homepage loaded', async () => {
      await expect(page).toHaveTitle(/Playwright/);
    });

    await test.step('Click the "Get started" link', async () => {
      await homePage.clickGetStarted();
    });

    await test.step('Confirm the Installation heading is visible', async () => {
      await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
    });
  });
});
