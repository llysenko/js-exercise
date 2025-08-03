import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

// @ts-ignore
import { page } from '../setup/hooks.ts';
// @ts-ignore
import { getMatchScores } from '../utils/match-simulator-utils.ts';

let previousScores: number[] = [];

Given('the match simulation is running less than 90 secs', async () => {
  await expect(page).toHaveURL(process.env.APP_URL!);
  await page.getByRole('button', { name: 'Start' }).click();
  await page.waitForTimeout(11_000);

  previousScores = await getMatchScores();
});

When(
  'the user finishes the simulation by clicking the {string} button before 90 secs have elapsed',
  async (label: string) => {
    await page.getByRole('button', { name: label }).click();
  }
);

Then('the simulation should stop', async () => {
  await page.waitForTimeout(11_000);

  const currentScores = await getMatchScores();

  expect(currentScores).toEqual(previousScores);
});
