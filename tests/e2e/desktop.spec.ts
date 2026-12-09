import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({ viewport: { width: 1440, height: 900 } });

test('桌面端 · 同一气泡内组合日历与时间列', async ({ page }, testInfo) => {
  await page.goto('/');
  const input = page.locator('.u-date-time-picker__input').first();
  await input.click();
  const panel = page.locator('.u-popover .u-date-time-picker__panel');
  await expect(panel).toBeVisible();
  await expect(panel.locator('.u-calendar')).toHaveCount(1);
  await expect(panel.locator('.u-time-columns')).toHaveCount(1);
  await expect(page.locator('.u-date-picker, .u-time-picker')).toHaveCount(0);

  await panel.locator('.u-calendar__day').nth(20).click();
  await panel
    .locator('.u-time-columns__column[data-key="hours"] .u-time-columns__option')
    .nth(10)
    .click();
  await expect(input).toHaveValue(/^\d{4}-\d{2}-\d{2} 10:/);
  await captureStep(page, testInfo, '01-combined', { selector: '.u-popover', kind: 'after' });
});

test('桌面端 · 页面无横向溢出', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.locator('.u-date-time-picker').first().waitFor();
  const overflow = await page.evaluate(() => {
    const root = document.scrollingElement ?? document.body;
    return root.scrollWidth - root.clientWidth;
  });
  expect(overflow).toBeLessThanOrEqual(1);
  await captureStep(page, testInfo, '02-layout', {
    selector: '.u-date-time-picker',
    kind: 'focus',
  });
});

test('桌面端 · 带秒示例渲染秒列', async ({ page }, testInfo) => {
  await page.goto('/?demo=seconds');
  const input = page.locator('.u-date-time-picker__input').first();
  await input.click();
  const seconds = page.locator('.u-popover .u-time-columns__column[data-key="seconds"]');
  await expect(seconds).toHaveCount(1);
  await captureStep(page, testInfo, '03-seconds', { selector: '.u-popover', kind: 'after' });
});
