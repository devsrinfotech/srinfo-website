import { mkdir } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { mockTurnstile } from './turnstile-mock';

test('Home highlights Watches, Large Appliances and IT Assets above the category grid', async ({ page }) => {
  await mockTurnstile(page);
  await page.goto('/#what-we-buy');
  const section = page.locator('#what-we-buy');
  const highlights = section.getByRole('region', { name: 'New & next' });
  const categoryGrid = section.locator('.category-highlights + section .category-grid');
  const watches = highlights.getByRole('link', { name: /Watches.*View buying details/ });
  const appliancePreview = highlights.locator('.category-card').filter({ has: page.getByRole('heading', { name: 'Large Appliances' }) });
  const itAssetsPreview = highlights.locator('.category-card').filter({ has: page.getByRole('heading', { name: 'IT Assets' }) });
  await expect(highlights.getByRole('heading', { level: 3 })).toHaveText(['Watches', 'Large Appliances', 'IT Assets']);
  await expect(categoryGrid.getByRole('heading', { level: 3 })).toHaveText(['Apparel & fashion', 'Footwear', 'Electronics', 'Home & kitchen']);
  await expect(watches.getByText('Newly launched', { exact: true })).toBeVisible();
  for (const preview of [appliancePreview, itAssetsPreview]) {
    await expect(preview.getByText('Coming soon', { exact: true })).toBeVisible();
    await expect(preview.and(page.getByRole('link'))).toHaveCount(0);
  }
  await expect(appliancePreview).toContainText('Air conditioners (ACs), refrigerators, washing machines and ovens.');
  await expect(itAssetsPreview).toContainText('Laptops, rack servers and workstation towers in bulk.');

  await mkdir('artifacts/category-launch', { recursive: true });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 1440 ? 980 : 1360 });
    await page.evaluate(() => document.fonts.ready);
    for (const card of [watches, appliancePreview, itAssetsPreview]) {
      await card.scrollIntoViewIfNeeded();
      await expect.poll(() => card.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    }
    await highlights.evaluate(section => section.scrollIntoView({ block: 'start', behavior: 'instant' }));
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
  await expect(page.getByRole('option', { name: /Large Appliances|IT Assets/i })).toHaveCount(0);
});
