// @ts-ignore
import { page } from '../setup/hooks.ts';

export const getMatchScores = async (): Promise<number[]> => {
  return await page.$$eval('[data-testid="match-item-score"]', elements =>
    elements.map(element => {
      const text = element.textContent || '';
      const [score1, score2] = text.split(':').map(s => parseInt(s.trim(), 10));

      return score1 + score2;
    })
  );
};

export const extractGoalCount = async () => {
  const text = await page.getByTestId('total-goals').textContent();
  const match = text?.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
};
