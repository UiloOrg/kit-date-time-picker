import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({ viewport: { width: 1440, height: 900 } });

const openCoverage = async (page: Page): Promise<string[]> => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?demo=coverage');
  await page.locator('#dt-basic').waitFor();
  return errors;
};

const todayKey = (): string => {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(
    today.getDate(),
  ).padStart(2, '0')}`;
};

test('日期时间覆盖 · 基础交互、键盘、暴露实例与内部组件', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const main = page.locator('#dt-basic');
  const popover = page.locator('.u-popover');
  const key = todayKey();

  await main.focus();
  await page.keyboard.press('ArrowDown');
  await expect(popover).toBeVisible();
  await popover.locator('.u-calendar__day[data-date="2026-06-20"]').click();
  await expect(main).toHaveValue('2026-06-20 09:30');
  await popover
    .locator('.u-time-columns__column[data-key="hours"] .u-time-columns__option')
    .nth(10)
    .click();
  await expect(main).toHaveValue('2026-06-20 10:30');

  await popover.locator('.u-calendar__nav').nth(1).click();
  await popover.getByRole('button', { name: '今天' }).click();
  await expect(main).toHaveValue(`${key} 10:30`);
  await popover.getByRole('button', { name: '现在' }).click();
  await expect(main).toHaveValue(new RegExp(`^${key} \\d{2}:\\d{2}$`));

  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  await main.click();
  await expect(popover).toBeVisible();
  await main.press('Escape');
  await expect(popover).toBeHidden();
  await expect(main).toBeFocused();

  await main.focus();
  await page.keyboard.press('Backspace');
  await expect(main).toHaveValue('');
  await expect(page.locator('#dt-clears')).toHaveText('1');

  const expose = page.locator('#dt-expose');
  await page.locator('#dt-read').click();
  await expect(page.locator('#dt-output')).toContainText('u-date-time-picker__host');
  await expect(page.locator('#dt-output')).toContainText('popover');
  await page.locator('#dt-open').click();
  await expect(popover).toBeVisible();
  await captureStep(page, testInfo, '01-expose-open', {
    selector: '.u-popover',
    kind: 'after',
  });
  await page.keyboard.press('Escape');
  await expect(popover).toBeHidden();
  await page.locator('#dt-close').click();
  await page.locator('#dt-focus').click();
  await expect(expose).toBeFocused();
  await page.locator('#dt-set-value').click();
  await expect(expose).toHaveValue('2026-07-08 08:15');
  await page.locator('#dt-clear').click();
  await expect(expose).toHaveValue('');

  const disabled = page.locator('#dt-disabled');
  await disabled.focus();
  await page.keyboard.press('Enter');
  await page.locator('#dt-disabled-open').click();
  await page.locator('#dt-disabled-clear').click();
  await disabled.dispatchEvent('click', { bubbles: true });
  await expect(page.locator('.u-popover')).toHaveCount(0);

  const modeInput = page.locator('#dt-mode');
  await modeInput.click();
  await expect(popover).toBeVisible();
  await page.locator('#dt-toggle-mode').click();
  await expect(popover).toBeHidden();
  await page.locator('#dt-toggle-mode').click();
  await modeInput.click();
  await expect(popover).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  const sub = page.locator('#dt-sub');
  await sub.click();
  await expect(popover).toBeVisible();
  await expect(popover.locator('.u-popover__title')).toHaveText('面板标题');
  await expect(popover.locator('.u-calendar__week-number').first()).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  expect(errors).toEqual([]);
});

test('日期时间覆盖 · 空值回退、确认取消与无时间格式', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const empty = page.locator('#dt-empty');
  const popover = page.locator('.u-popover');
  const key = todayKey();
  const clearButton = page.locator(
    '.u-date-time-picker__host:has(#dt-empty) .u-date-time-picker__clear',
  );

  await empty.click();
  await expect(popover).toBeVisible();
  await popover.locator('.u-calendar__day:not(.is-outside)').nth(10).click();
  await expect(empty).toHaveValue(/^\d{4}-\d{2}-\d{2} 00:00$/);

  await clearButton.click();
  await expect(empty).toHaveValue('');
  await popover
    .locator('.u-time-columns__column[data-key="hours"] .u-time-columns__option')
    .nth(8)
    .click();
  await expect(empty).toHaveValue(`${key} 08:00`);

  await clearButton.click();
  await expect(empty).toHaveValue('');
  await popover.getByRole('button', { name: '今天' }).click();
  await expect(empty).toHaveValue(new RegExp(`^${key} \\d{2}:\\d{2}$`));

  await clearButton.click();
  await expect(empty).toHaveValue('');
  await popover.getByRole('button', { name: '现在' }).click();
  await expect(empty).toHaveValue(new RegExp(`^${key} \\d{2}:\\d{2}$`));
  await captureStep(page, testInfo, '02-empty-fallback', {
    selector: '.u-popover',
    kind: 'after',
  });
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  const confirm = page.locator('#dt-confirm');
  await confirm.click();
  await expect(popover).toBeVisible();
  await popover.locator('.u-calendar__day[data-date="2026-06-20"]').click();
  await expect(confirm).toHaveValue('2026-06-15 09:30');
  await popover.getByRole('button', { name: '取消' }).click();
  await expect(popover).toBeHidden();
  await expect(confirm).toHaveValue('2026-06-15 09:30');

  await confirm.click();
  await expect(popover).toBeVisible();
  await popover.locator('.u-calendar__day[data-date="2026-06-21"]').click();
  await popover.getByRole('button', { name: '确认' }).click();
  await expect(popover).toBeHidden();
  await expect(confirm).toHaveValue('2026-06-21 09:30');
  await expect(confirm).toBeFocused();

  const formatInput = page.locator('#dt-format');
  await formatInput.click();
  await expect(popover).toBeVisible();
  await expect(popover.locator('.u-time-columns')).toBeVisible();
  await popover
    .locator('.u-time-columns__column[data-key="hours"] .u-time-columns__option')
    .nth(7)
    .click();
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();
  await expect(formatInput).toHaveValue('2026-06-15');

  expect(errors).toEqual([]);
});

test('日期时间覆盖 · 底部面板选项卡、堆叠与取消重置', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const sheet = page.locator('#dt-sheet');
  const drawer = page.locator('.u-drawer:visible');

  await sheet.click();
  await expect(drawer).toBeVisible();
  const tabs = drawer.locator('.u-date-time-picker__tab');
  await expect(tabs).toHaveCount(2);
  await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await drawer
    .locator('.u-time-columns__column[data-key="hours"] .u-time-columns__option')
    .nth(11)
    .click();
  await tabs.nth(0).click();
  await drawer.locator('.u-calendar__day[data-date="2026-06-16"]').click();
  await captureStep(page, testInfo, '03-sheet-tabs', { selector: '.u-drawer', kind: 'after' });
  await drawer.locator('[data-uilo-drawer-action="cancel"]').click();
  await expect(drawer).toBeHidden();
  await expect(sheet).toHaveValue('2026-06-15 09:30');

  await sheet.click();
  await expect(drawer).toBeVisible();
  await expect(drawer.locator('.u-date-time-picker__tab').nth(0)).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await drawer.locator('.u-calendar__day[data-date="2026-06-17"]').click();
  await drawer.locator('[data-uilo-drawer-action="confirm"]').click();
  await expect(drawer).toBeHidden();
  await expect(sheet).toHaveValue('2026-06-17 09:30');
  await expect(sheet).toBeFocused();

  const stacked = page.locator('#dt-stacked');
  await stacked.click();
  await expect(drawer).toBeVisible();
  await expect(drawer.locator('.u-date-time-picker__tab')).toHaveCount(0);
  await expect(drawer.locator('.u-date-time-picker__section')).toHaveCount(2);
  await drawer.locator('[data-uilo-drawer-action="cancel"]').click();
  await expect(drawer).toBeHidden();

  const tabsLayout = page.locator('#dt-sheet-tabs');
  await tabsLayout.click();
  await expect(drawer).toBeVisible();
  await expect(drawer.locator('.u-date-time-picker__tab')).toHaveCount(2);
  await drawer.locator('.u-date-time-picker__tab').nth(1).click();
  await drawer.locator('[data-uilo-drawer-action="cancel"]').click();
  await expect(drawer).toBeHidden();

  expect(errors).toEqual([]);
});
