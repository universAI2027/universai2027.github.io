import { test, expect } from '@playwright/test';

async function enterStarField(page) {
  const area = page.locator('.orbit-art');
  const bounds = await area.boundingBox();
  await page.mouse.move(bounds.x + bounds.width * .65, bounds.y + bounds.height * .35, { steps: 12 });
  await expect(area).toHaveAttribute('data-engaged', 'true');
}

test('star field responds to the pointer, settles on exit, and leaves links usable', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('./');
  const canvas = page.locator('.orbit-canvas');
  await expect.poll(() => canvas.evaluate(el => el.width)).toBeGreaterThan(300);
  const idle = await canvas.evaluate(el => el.toDataURL());
  await enterStarField(page);
  await expect.poll(() => canvas.evaluate(el => el.toDataURL())).not.toBe(idle);
  await page.waitForTimeout(450);
  await page.screenshot({ path: 'test-results/orbit-hover.png' });
  await page.mouse.move(20, 20);
  await expect(page.locator('.orbit-art')).toHaveAttribute('data-engaged', 'false');
  await page.waitForTimeout(1600);
  const settled = await canvas.evaluate(el => el.toDataURL());
  await page.waitForTimeout(250);
  expect(await canvas.evaluate(el => el.toDataURL())).toBe(settled);
  // The labyrinth must disappear completely, preserving the approved idle sky.
  expect(settled).toBe(idle);
  await page.getByRole('link', { name: 'View program', exact: true }).click();
  await expect(page).toHaveURL(/section=program$/);
  expect(errors).toEqual([]);
});

test('reduced motion gives a static highlight and the canvas pauses outside the viewport', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('./');
  const canvas = page.locator('.orbit-canvas');
  await enterStarField(page);
  const still = await canvas.evaluate(el => el.toDataURL());
  await page.waitForTimeout(300);
  expect(await canvas.evaluate(el => el.toDataURL())).toBe(still);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect.poll(() => canvas.evaluate(el => el.toDataURL())).not.toBe(still);
  await page.evaluate(() => document.getElementById('program').scrollIntoView());
  await expect(page.locator('.orbit-art')).toHaveAttribute('data-engaged', 'false');
  await page.waitForTimeout(100);
  const offscreen = await canvas.evaluate(el => el.toDataURL());
  await page.waitForTimeout(300);
  expect(await canvas.evaluate(el => el.toDataURL())).toBe(offscreen);
});
