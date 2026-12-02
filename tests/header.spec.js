import { test, expect } from '@playwright/test';

for (const width of [1440, 375]) {
  test(`detail page header stays flush with the viewport while scrolling at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of ['venue', 'information-about-crete']) {
      await page.goto(`./#/practical-information/${route}`);
      await page.evaluate(() => document.fonts.ready);
      const header = page.locator('.site-header');
      await expect(header).not.toHaveClass(/is-scrolled/);
      // Check every animation frame, including both sides of the compact-header threshold.
      for (const y of [16, 31, 150, 20, 0]) {
        const gaps = await page.evaluate(async target => {
          window.scrollTo({ top: target, behavior: 'instant' });
          const gaps = [];
          for (let frame = 0; frame < 20; frame++) {
            await new Promise(requestAnimationFrame);
            const header = document.querySelector('.site-header');
            if (header.getBoundingClientRect().top !== 0 || !document.elementFromPoint(2, 1)?.closest('.site-header')) gaps.push(frame);
          }
          return gaps;
        }, y);
        expect(gaps).toEqual([]);
      }
      await expect(header).not.toHaveClass(/is-scrolled/);
      await page.screenshot({ path: `test-results/header-${route}-${width}.png` });
    }
  });
}
