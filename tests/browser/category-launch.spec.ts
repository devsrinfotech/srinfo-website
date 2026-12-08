import { mkdir } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { mockTurnstile } from './turnstile-mock';

test('Home highlights Watches and the Large Appliances preview above the category grid', async ({ page }) => {
  await mockTurnstile(page);
  await page.goto('/#what-we-buy');
  const section = page.locator('#what-we-buy');
  const highlights = section.getByRole('region', { name: 'New & next' });
  const categoryGrid = section.locator('.category-highlights + section .category-grid');
  const watches = highlights.getByRole('link', { name: /Watches.*View buying details/ });
  const appliancePreview = highlights.locator('.category-card').filter({ has: page.getByRole('heading', { name: 'Large Appliances' }) });
  await expect(categoryGrid.getByRole('heading', { level: 3 })).toHaveText(['Apparel & fashion', 'Footwear', 'Electronics', 'Home & kitchen']);
  await expect(watches.getByText('Newly launched', { exact: true })).toBeVisible();
  await expect(appliancePreview.getByText('Coming soon', { exact: true })).toBeVisible();
  await expect(appliancePreview).toContainText('Air conditioners (ACs), refrigerators, washing machines and ovens.');
  await expect(appliancePreview.and(page.getByRole('link'))).toHaveCount(0);

  await mkdir('artifacts/category-launch', { recursive: true });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 980 });
    await page.evaluate(() => document.fonts.ready);
    for (const card of [watches, appliancePreview]) {
      await card.scrollIntoViewIfNeeded();
      await expect.poll(() => card.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    }
    await highlights.screenshot({ path: `artifacts/category-launch/highlights-${width}.png` });
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    if (width === 1440) {
      await categoryGrid.screenshot({ path: 'artifacts/category-launch/desktop-grid.png' });
    }
  }

  await watches.click();
  await expect(page).toHaveURL(/\/categories\/watches\/$/);
  await expect(page).toHaveTitle('Surplus Watch Buyers in India | SR Infotech');
  await page.getByRole('link', { name: 'Discuss your watch stock' }).click();
  await expect(page.getByLabel('Inventory category')).toHaveValue('Watches liquidation');
  await expect(page.getByRole('option', { name: 'Large Appliances' })).toHaveCount(0);
});
