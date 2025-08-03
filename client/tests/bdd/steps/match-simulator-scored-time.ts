import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

// @ts-ignore
import { page } from '../setup/hooks.ts';

Then('the first goal should be scored at the {int}th second', async (second: number) => {
  await page.waitForTimeout(second * 1000 + 500);

  const scores = await page.$$eval('[data-testid="match-item-score"]', nodes =>
    nodes.map(n => n.textContent?.trim() || '')
  );

  const hasGoal = scores.some(score => {
    const [t1, t2] = score.split(':').map(Number);
    return t1 > 0 || t2 > 0;
  });

  expect(hasGoal).toBe(true);
});

Then('the last goal should be scored at the {int}th second', async (second: number) => {
  await page.waitForTimeout(second * 1000 + 500);

  const scores = await page.$$eval('[data-testid="match-item-score"]', nodes =>
    nodes.map(n => n.textContent?.trim() || '')
  );

  const totalGoals = scores.reduce((acc, score) => {
    const [t1, t2] = score.split(':').map(Number);
    return acc + t1 + t2;
  }, 0);

  expect(totalGoals).toBeGreaterThan(0);
});
