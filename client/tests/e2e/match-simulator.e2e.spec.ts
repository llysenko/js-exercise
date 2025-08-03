import { expect, test } from '@playwright/test';
import { config } from 'dotenv';
import { type Page } from 'playwright';

config();

const APP_URL = process.env.APP_URL || 'http://localhost:5173';
const SCORE_INTERVAL = 10_000;

const getScore = (page: Page): Promise<number> => {
  return page.$$eval('[data-testid="match-item-score"]', elements =>
    elements.reduce((sum, element) => {
      const text = element.textContent || '';
      const [score1, score2] = text.split(':').map(s => parseInt(s.trim(), 10));

      return sum + score1 + score2;
    }, 0)
  );
};

test.describe('Match Simulator App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(APP_URL);
  });

  test('loads initial UI properly', async ({ page }) => {
    await expect(page.getByRole('button')).toHaveText(/Start/i);
    await expect(page.locator('text=Total goals')).toHaveText(/Total goals: 0/);
  });

  test('starts simulation and updates scores', async ({ page }) => {
    await page.getByRole('button', { name: /Start/i }).click();

    await expect(page.getByRole('button')).toHaveText(/Finish/i);

    const initialTotal = await getScore(page);

    await page.waitForTimeout(SCORE_INTERVAL);

    const updatedTotal = await getScore(page);

    expect(updatedTotal - initialTotal).toBe(1);
  });

  test('restarts simulation and resets scores', async ({ page }) => {
    await page.getByRole('button', { name: /Start/i }).click();
    await page.waitForTimeout(SCORE_INTERVAL);
    await page.getByRole('button', { name: /Finish/i }).click();
    await page.getByRole('button', { name: /Restart/i }).click();

    const totalScore = await getScore(page);

    expect(totalScore).toBe(0);
  });
});
