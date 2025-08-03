import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

// @ts-ignore
import { page } from '../setup/hooks.ts';

Given('the user is on the match simulator page', async () => {
  await expect(page).toHaveURL(process.env.APP_URL!);
});

When('the user clicks the "Start" button', async () => {
  const button = page.getByRole('button', { name: 'Start' });
  await expect(button).toBeVisible();
  await button.click();
});
