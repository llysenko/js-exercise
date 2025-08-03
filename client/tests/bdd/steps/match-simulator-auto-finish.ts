import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

// @ts-ignore
import { page } from '../setup/hooks.ts';

Given('the user starts the match simulation', async () => {
  await expect(page).toHaveURL(process.env.APP_URL!);
  await page.getByRole('button', { name: 'Start' }).click();
});

When('{int} seconds have elapsed', async (duration: number) => {
  // Wait for interval (add 1s buffer)
  await page.waitForTimeout(duration * 1000 + 1000);
});

Then('the simulation should stop automatically', async () => {
  const restartButton = page.getByRole('button', { name: 'Restart' });
  await expect(restartButton).toBeVisible();
});
