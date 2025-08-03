import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

// @ts-ignore
import { page } from '../setup/hooks.ts';

Then('the {string} button should be visible', async (label: string) => {
  const button = page.getByRole('button', { name: label });
  await expect(button).toBeVisible();
});
