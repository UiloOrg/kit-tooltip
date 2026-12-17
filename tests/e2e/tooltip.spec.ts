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

test('tooltip：初始打开、禁用关闭、关闭延迟与卸载清理', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?demo=coverage');
  await expect(page.locator('#coverage')).toBeVisible();
  const initialTooltip = page.getByRole('tooltip').filter({ hasText: '初始打开' });
  await expect(initialTooltip).toBeVisible();
  await captureStep(page, testInfo, '06-initial-open', { selector: '#coverage' });

  const disabledTrigger = page.locator('#tooltip-disabled-trigger');
  await disabledTrigger.click();
  const disabledTooltip = page.getByRole('tooltip').filter({ hasText: '禁用切换' });
  await expect(disabledTooltip).toBeVisible();
  await expect(page.locator('#tooltip-disabled-state')).toHaveText('open');
  await page.locator('#tooltip-toggle-disabled').click();
  await expect(disabledTooltip).toHaveCount(0);
  await expect(page.locator('#tooltip-disabled-state')).toHaveText('closed');
  await captureStep(page, testInfo, '07-disabled-hide', { selector: '#coverage' });

  const delayTrigger = page.locator('#delay button').first();
  await delayTrigger.hover();
  const delayTooltip = page.getByRole('tooltip').filter({ hasText: '400ms' });
  await expect(delayTooltip).toBeVisible({ timeout: 3_000 });
  await page.locator('#delay .demo-hint').hover();
  await expect(delayTooltip).toHaveCount(0, { timeout: 3_000 });
  await captureStep(page, testInfo, '08-close-delay', { selector: '#delay' });

  const unmountTrigger = page.locator('#tooltip-unmount-trigger');
  await unmountTrigger.hover();
  await expect(page.getByRole('tooltip').filter({ hasText: '卸载测试' })).toBeVisible();
  await page.locator('#tooltip-unmount').click();
  await expect(unmountTrigger).toHaveCount(0);
  await expect(page.getByRole('tooltip').filter({ hasText: '卸载测试' })).toHaveCount(0);
  await captureStep(page, testInfo, '09-unmounted', { selector: '#delay' });

  expect(errors).toEqual([]);
});
