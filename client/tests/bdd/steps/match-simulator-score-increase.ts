import { Given, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

// @ts-ignore
import { page } from '../setup/hooks.ts';
// @ts-ignore
import { extractGoalCount, getMatchScores } from '../utils/match-simulator-utils.ts';

Given('the match simulation is running', async () => {
  await page.goto('http://localhost:5173');
  await page.getByRole('button', { name: 'Start' }).click();
});

Then('a team score should increment at every {int}-second interval', async (interval: number) => {
  const initialScores = await getMatchScores();
  const initialTotal = initialScores.reduce((sum, val) => sum + val, 0);

  // Wait for interval (add 1s buffer)
  await page.waitForTimeout(interval * 1000 + 1000);

  const updatedScores = await getMatchScores();
  const updatedTotal = updatedScores.reduce((sum, val) => sum + val, 0);

  expect(updatedTotal).toBeGreaterThan(initialTotal);
});

Then('the total goals should increase accordingly', async () => {
  const initialTotalGoals = await extractGoalCount();

  await page.waitForTimeout(11_000);

  const updatedTotalGoals = await extractGoalCount();

  expect(updatedTotalGoals).toBeGreaterThan(initialTotalGoals);
});
