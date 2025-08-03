import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

// @ts-ignore
import { page } from '../setup/hooks.ts';

Then('the simulation should begin', async () => {
  const button = page.getByRole('button', { name: 'Finish' });
  await expect(button).toBeVisible();
});
