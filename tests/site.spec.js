import { test, expect } from '@playwright/test';
import { navigation, pages } from '../src/content.js';

test('every conference page renders directly and refreshes under a repository subpath', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('UniversAI 2.0');
  await page.screenshot({ path: 'test-results/home-desktop.png', fullPage: true });
  const allItems = navigation.flatMap((item) => [item, ...(item.children || [])]).filter((item) => item.path !== '/');
  for (const item of allItems) {
    await page.goto(`./#${item.path}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(item.label);
    if (pages[item.path].notice) await expect(page.getByRole('alert')).toHaveText(pages[item.path].notice);
    else await expect(page.getByRole('alert')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Circular 1');
  expect(errors).toEqual([]);
});

test('desktop navigation, dropdowns, history, and unknown routes work', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('./');
  await page.getByRole('button', { name: 'Open Practical Information menu' }).click();
  await page.getByRole('menuitem', { name: 'Venue', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Venue');
  await expect(page.locator('main')).toBeFocused();
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('UniversAI 2.0');
  await page.getByRole('button', { name: 'Open Circulars menu' }).click();
  await page.getByRole('menuitem', { name: 'Circular 1' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Circular 1');
  await page.goto('./#/missing-page');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
  await page.getByRole('link', { name: 'Return home' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('UniversAI 2.0');
});

test('mobile navigation and all pages fit a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.screenshot({ path: 'test-results/home-mobile.png', fullPage: true });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.getByRole('button', { name: 'Expand Practical Information' }).click();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Information about Crete', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Information about Crete');
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).not.toBeVisible();
  for (const path of ['/', ...Object.keys(pages)]) {
    await page.goto(`./#${path}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});

test('primary navigation scrolls to sections, updates active links, and compacts the header', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('./');
  const header = page.locator('.site-header');
  const nav = page.getByRole('navigation', { name: 'Main navigation', exact: true });
  await expect(header).not.toHaveClass(/is-scrolled/);
  await page.screenshot({ path: 'test-results/navigation-desktop.png' });
  await nav.getByRole('link', { name: 'Program', exact: true }).click();
  await expect(page).toHaveURL(/#\/\?section=program$/);
  await expect.poll(() => page.locator('#program').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(82);
  await expect(header).toHaveClass(/is-scrolled/);
  await expect(nav.getByRole('link', { name: 'Program', exact: true })).toHaveAttribute('aria-current', 'location');
  await page.screenshot({ path: 'test-results/navigation-scrolled.png' });
  await page.evaluate(() => document.querySelector('#practical-information').scrollIntoView());
  await expect(nav.getByRole('link', { name: 'Practical Information', exact: true })).toHaveAttribute('aria-current', 'location');
  // Clicking the same URL again must still scroll to its section.
  await nav.getByRole('link', { name: 'Program', exact: true }).click();
  await expect.poll(() => page.locator('#program').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(82);
  await nav.getByRole('link', { name: 'Registration', exact: true }).click();
  await expect(nav.getByRole('link', { name: 'Registration', exact: true })).toHaveAttribute('aria-current', 'location');
  await expect(page.getByRole('heading', { level: 2, name: 'Registration', exact: true })).toBeInViewport();
  await page.getByRole('button', { name: 'Back to top' }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(header).not.toHaveClass(/is-scrolled/);
});

test('section URLs survive reload, history, and reduced-motion navigation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('./#/?section=circulars');
  await expect.poll(() => page.locator('#circulars').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(82);
  await page.reload();
  await expect.poll(() => page.locator('#circulars').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(82);
  const program = page.getByRole('navigation', { name: 'Main navigation', exact: true }).getByRole('link', { name: 'Program', exact: true });
  await program.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#program')).toBeFocused();
  await expect.poll(() => page.locator('#program').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(82);
  await page.goBack();
  await expect.poll(() => page.locator('#circulars').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(82);
  await page.goForward();
  await expect.poll(() => page.locator('#program').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(82);
});

test('mobile menu closes after a section selection and expands subpages accessibly', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  const menu = page.getByRole('navigation', { name: 'Mobile navigation', exact: true });
  await menu.getByRole('link', { name: 'Program', exact: true }).click();
  await expect(menu).not.toBeVisible();
  await expect.poll(() => page.locator('#program').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(84);
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.getByRole('button', { name: 'Expand Practical Information' }).click();
  await expect(menu.getByRole('link', { name: 'Venue', exact: true })).toBeVisible();
  await page.screenshot({ path: 'test-results/navigation-mobile.png' });
  await menu.getByRole('link', { name: 'Venue', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Venue');
  await expect(menu).not.toBeVisible();
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.keyboard.press('Escape');
  await expect(menu).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused();
});
