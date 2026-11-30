import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('tooltip：位置、触发、延迟与受控状态', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const basic = page.locator('#app button');
  await expect(basic).toBeVisible();
  await basic.hover();
  await expect(page.getByRole('tooltip')).toContainText('查看当前版本与更新记录');
  await captureStep(page, testInfo, '01-entry');
  await page.keyboard.press('Escape');

  const placement = page.locator('#placement button').first();
  await placement.hover();
  await expect(page.getByRole('tooltip')).toContainText('上方居中');
  await captureStep(page, testInfo, '02-placement');
  await page.keyboard.press('Escape');

  const trigger = page.locator('#trigger button');
  await trigger.nth(1).focus();
  await expect(page.getByRole('tooltip')).toContainText('聚焦显示');
  await trigger.nth(2).click();
  await expect(page.getByRole('tooltip')).toContainText('点击切换');
  await captureStep(page, testInfo, '03-trigger');
  await trigger.nth(2).click();
  await expect(page.getByRole('tooltip')).toHaveCount(0);

  const delay = page.locator('#delay button').first();
  await delay.hover();
  await expect(page.getByRole('tooltip')).toContainText('400ms', { timeout: 2000 });
  await captureStep(page, testInfo, '04-delay');
  await page.keyboard.press('Escape');

  const controlled = page.locator('#controlled button').first();
  await controlled.click();
  await expect(page.getByRole('tooltip')).toContainText('由外部状态控制');
  await captureStep(page, testInfo, '05-controlled');
  expect(errors).toEqual([]);
});
