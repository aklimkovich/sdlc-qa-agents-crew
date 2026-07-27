import { Page, Locator } from '@playwright/test';

/**
 * Page Object for the Playwright homepage.
 * No assertions live here — per the playwright-standards skill, assertions belong in the test.
 */
export class HomePage {
  readonly page: Page;
  readonly getStartedLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
  }

  async goto() {
    await this.page.goto('https://playwright.dev/');
  }

  async clickGetStarted() {
    await this.getStartedLink.click();
  }
}
