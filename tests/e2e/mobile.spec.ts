import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

const openPage = async (page: Page): Promise<void> => {
  await page.addInitScript(() => {
    document.documentElement.setAttribute('data-uilo-touch', '');
  });
  await page.goto('/');
  await page.locator('.u-date-time-picker').first().waitFor();
};

test('移动端 · 单一底部面板与日期/时间分段', async ({ page }, testInfo) => {
  await openPage(page);
  await page.locator('.u-date-time-picker__input').first().click();
  const drawer = page.locator('.u-drawer').first();
  await expect(drawer).toBeVisible();
  await expect(drawer.locator('.u-date-time-picker__tab')).toHaveCount(2);
  await expect(drawer.locator('.u-calendar')).toBeVisible();

  const metrics = await page.evaluate(() => {
    const panel = document.querySelector<HTMLElement>('.u-drawer');
    const rect = panel?.getBoundingClientRect();
    return {
      width: rect?.width ?? 0,
      height: rect?.height ?? 0,
      bottom: rect?.bottom ?? 0,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      overflow: panel ? panel.scrollWidth - panel.clientWidth : 0,
    };
  });
  expect(metrics.width).toBeGreaterThanOrEqual(metrics.viewportWidth - 2);
  expect(metrics.height).toBeLessThanOrEqual(metrics.viewportHeight * 0.8 + 2);
  expect(Math.abs(metrics.bottom - metrics.viewportHeight)).toBeLessThanOrEqual(2);
  expect(metrics.overflow).toBeLessThanOrEqual(1);
  await captureStep(page, testInfo, '01-sheet', { selector: '.u-drawer', kind: 'after' });
});

test('移动端 · 触控目标 ≥44px 与输入字号 ≥16px', async ({ page }, testInfo) => {
  await openPage(page);
  const fontSize = await page.evaluate(() => {
    const input = document.querySelector<HTMLElement>('.u-date-time-picker__input');
    return input ? Number.parseFloat(getComputedStyle(input).fontSize) : 0;
  });
  expect(fontSize).toBeGreaterThanOrEqual(16);

  await page.locator('.u-date-time-picker__input').first().click();
  await expect(page.locator('.u-drawer').first()).toBeVisible();
  const tooSmall = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('.u-calendar__day, .u-time-columns__option')]
      .map((element) => element.getBoundingClientRect())
      .filter((rect) => rect.width > 0 && (rect.width < 43.5 || rect.height < 43.5))
      .map((rect) => ({ width: Math.round(rect.width), height: Math.round(rect.height) })),
  );
  expect(tooSmall).toEqual([]);
  await captureStep(page, testInfo, '02-touch', { selector: '.u-drawer', kind: 'focus' });
});

test('移动端 · 选择并确认后关闭与返回焦点', async ({ page }, testInfo) => {
  await openPage(page);
  const input = page.locator('.u-date-time-picker__input').first();
  await input.click();
  const drawer = page.locator('.u-drawer').first();
  await drawer.locator('.u-calendar__day').nth(20).click();
  await drawer.locator('.u-date-time-picker__tab').nth(1).click();
  await expect(drawer.locator('.u-time-columns')).toBeVisible();
  await drawer
    .locator('.u-time-columns__column[data-key="minutes"] .u-time-columns__option')
    .nth(45)
    .click();
  await drawer.getByRole('button', { name: '确认' }).click();
  await expect(page.locator('.u-drawer')).toBeHidden();
  await expect(input).toBeFocused();
  await captureStep(page, testInfo, '03-selected', {
    selector: '.u-date-time-picker',
    kind: 'after',
  });
});
