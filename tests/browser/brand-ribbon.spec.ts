import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

test('brand ribbon scrolls below the hero without a button and respects motion preferences', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  const ribbon = page.getByRole('region', { name: 'Brands we consider for bulk buying.' });
  await expect(ribbon).toBeVisible();
  expect(await ribbon.evaluate(element => element.previousElementSibling?.classList.contains('hero'))).toBe(true);
  const brands = ribbon.getByRole('list', { name: 'Example apparel, footwear and kitchen brands' }).getByRole('listitem');
  await expect(brands).toHaveCount(22);
  expect((await brands.allTextContents()).slice(0, 9)).toEqual([
    'U.S. Polo Assn.', 'Sparx', 'Prestige',
    'Flying Machine', 'Campus', 'Pigeon',
    'Allen Solly', 'Nike', 'Philips',
  ]);
  await expect(ribbon.getByRole('button')).toHaveCount(0);
  await expect(ribbon).toHaveAttribute('data-animated', 'true');
  const track = ribbon.locator('.brand-ribbon-track');
  await expect(track).toHaveCSS('animation-play-state', 'running');
  const start = await track.evaluate(element => getComputedStyle(element).transform);
  await expect.poll(() => track.evaluate(element => getComputedStyle(element).transform)).not.toBe(start);
  await mkdir('artifacts/brand-ribbon', { recursive: true });
  await page.evaluate(() => document.fonts.ready);
  await ribbon.screenshot({ path: 'artifacts/brand-ribbon/desktop.png', animations: 'disabled' });
  await page.setViewportSize({ width: 390, height: 844 });
  await ribbon.screenshot({ path: 'artifacts/brand-ribbon/mobile.png', animations: 'disabled' });

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(track).toHaveCSS('animation-name', 'none');
  await expect(ribbon.getByRole('button')).toHaveCount(0);
  await expect(ribbon.locator('.brand-ribbon-list').first()).toHaveCSS('flex-wrap', 'wrap');
  await ribbon.screenshot({ path: 'artifacts/brand-ribbon/reduced-motion-mobile.png', animations: 'disabled' });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(ribbon).toHaveAttribute('data-animated', 'true');
  await expect(ribbon.getByRole('button')).toHaveCount(0);
});

test('brand names remain readable without JavaScript and with reduced motion on small phones', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 844 } });
  const page = await context.newPage();
  await page.goto(`${baseURL}/`);
  const ribbon = page.getByRole('region', { name: 'Brands we consider for bulk buying.' });
  await expect(ribbon).toBeVisible();
  await expect(ribbon.getByRole('listitem')).toHaveCount(22);
  await expect(ribbon.getByRole('button')).toHaveCount(0);
  await expect(ribbon.locator('.brand-ribbon-track')).toHaveCSS('animation-name', 'none');
  for (const name of ['Levi’s', 'Lee Cooper', 'New Balance', 'Crompton', 'Bergner']) {
    await expect(ribbon.getByText(name, { exact: true }).first()).toBeVisible();
  }
  await page.evaluate(() => document.fonts.ready);
  const categoryLabel = ribbon.getByText('Apparel · Footwear · Home & Kitchen · Electronics', { exact: true });
  expect(await categoryLabel.evaluate(element => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getClientRects().length;
  })).toBe(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  await context.close();
});
