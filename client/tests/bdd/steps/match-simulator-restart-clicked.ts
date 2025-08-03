import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

// @ts-ignore
import { page } from '../setup/hooks.ts';
// @ts-ignore
import { extractGoalCount } from '../utils/match-simulator-utils.ts';

Given('the match simulation has finished', async () => {
  await expect(page).toHaveURL(process.env.APP_URL!);
  await page.getByRole('button', { name: 'Start' }).click();

  const finishButton = page.getByRole('button', { name: 'Finish' });
  await finishButton.waitFor({ state: 'visible' });
  await finishButton.click();
});

When('the user clicks the "Restart" button', async () => {
  await page.getByRole('button', { name: 'Restart' }).click();
});

Then('the match scores should be reset', async () => {
  const totalGoals = await extractGoalCount();

  expect(totalGoals).toEqual(0);
});
