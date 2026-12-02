import { test, expect } from '@playwright/test';
import { conference, venue } from '../src/content.js';

for (const width of [1440, 375]) {
  test(`venue details and photo controls work at ${width}px`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('./#/practical-information/venue');
    await expect(page.getByRole('heading', { name: venue.name, exact: true })).toBeVisible();
    await expect(page.getByRole('alert')).toContainText(conference.dates);
    await expect(page.getByRole('link', { name: 'Open in Google Maps' })).toHaveAttribute('href', venue.mapUrl);
    const gallery = page.getByRole('region', { name: 'Venue photos' });
    await expect(gallery.getByRole('group')).toHaveAttribute('aria-label', `1 of 4: ${venue.photos[0].title}`);
    await gallery.getByRole('button', { name: 'Previous venue photo' }).click();
    await expect(gallery.getByRole('group')).toHaveAttribute('aria-label', `4 of 4: ${venue.photos[3].title}`);
    await gallery.getByRole('button', { name: 'Next venue photo' }).click();
    await expect(gallery.getByRole('group')).toHaveAttribute('aria-label', `1 of 4: ${venue.photos[0].title}`);
    await gallery.getByRole('button', { name: `Show photo 3: ${venue.photos[2].title}` }).click();
    await expect(gallery.getByRole('button', { name: `Show photo 3: ${venue.photos[2].title}` })).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('ArrowLeft');
    await expect(gallery.getByRole('group')).toHaveAttribute('aria-label', `2 of 4: ${venue.photos[1].title}`);
    await expect.poll(() => gallery.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(page.locator('.site-header')).not.toHaveClass(/is-scrolled/);
    await page.screenshot({ path: `test-results/venue-${width}.png`, fullPage: true });
    await page.reload();
    await expect(gallery.getByRole('group')).toHaveAttribute('aria-label', `1 of 4: ${venue.photos[0].title}`);
    expect(errors).toEqual([]);
  });
}
