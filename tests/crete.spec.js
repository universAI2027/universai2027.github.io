import { test, expect } from '@playwright/test';
import { crete } from '../src/content.js';

for (const width of [1440, 375]) {
  test(`Crete content and gallery work at ${width}px`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('./#/practical-information/information-about-crete');
    await expect(page.getByRole('heading', { name: 'The island of Crete', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Heraklion, the capital of Crete' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Getting to Heraklion (HER) by air' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Heraklion Archaeological Museum' })).toHaveAttribute('href', 'https://heraklionmuseum.gr/');
    await expect(page.getByText('Crete is not a confirmed location', { exact: false })).toHaveCount(0);
    const gallery = page.getByRole('region', { name: 'Crete photos' });
    await expect(gallery.getByRole('group')).toHaveAttribute('aria-label', `1 of ${crete.photos.length}: ${crete.photos[0].title}`);
    await gallery.getByRole('button', { name: 'Previous crete photo' }).click();
    await expect(gallery.getByRole('group')).toHaveAttribute('aria-label', `${crete.photos.length} of ${crete.photos.length}: ${crete.photos.at(-1).title}`);
    await gallery.getByRole('button', { name: 'Next crete photo' }).click();
    await expect(gallery.getByRole('group')).toHaveAttribute('aria-label', `1 of ${crete.photos.length}: ${crete.photos[0].title}`);
    await expect(gallery.getByRole('button')).toHaveCount(2);
    await expect(gallery.locator('.venue-photo-selectors')).toHaveCount(0);
    await page.keyboard.press('ArrowRight');
    await expect(gallery.getByRole('group')).toHaveAttribute('aria-label', `2 of ${crete.photos.length}: ${crete.photos[1].title}`);
    await expect.poll(() => gallery.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(page.locator('.site-header')).not.toHaveClass(/is-scrolled/);
    await page.screenshot({ path: `test-results/crete-${width}.png`, fullPage: true });
    expect(errors).toEqual([]);
  });
}
