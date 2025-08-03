import { describe, expect, test, vi } from 'vitest';

import { getRandomTeamId, updateScoreByTeamId } from '../../src/utils/match-utils';

const mockMatches = [
  {
    id: 1,
    teamOne: { id: 1, name: 'Germany' },
    teamTwo: { id: 2, name: 'Poland' },
    scoreTeamOne: 0,
    scoreTeamTwo: 0
  },
  {
    id: 2,
    teamOne: { id: 3, name: 'Brazil' },
    teamTwo: { id: 4, name: 'Mexico' },
    scoreTeamOne: 0,
    scoreTeamTwo: 0
  }
];

describe('updateScoreByTeamId', () => {
  test('increments scoreTeamOne when teamOne.id matches', () => {
    const updated = updateScoreByTeamId(mockMatches, 1);
    expect(updated[0].scoreTeamOne).toBe(1);
    expect(updated[0].scoreTeamTwo).toBe(0);
  });

  test('increments scoreTeamTwo when teamTwo.id matches', () => {
    const updated = updateScoreByTeamId(mockMatches, 2);
    expect(updated[0].scoreTeamOne).toBe(0);
    expect(updated[0].scoreTeamTwo).toBe(1);
  });

  test('does not change scores if teamId does not match', () => {
    const updated = updateScoreByTeamId(mockMatches, 999);
    expect(updated).toEqual(mockMatches);
  });

  test('does not mutate original array', () => {
    const copy = structuredClone(mockMatches);
    updateScoreByTeamId(copy, 1);
    expect(copy).toEqual(mockMatches);
  });
});

describe('getRandomTeamId', () => {
  test('returns a team ID that exists in the match list', () => {
    const teamIds = mockMatches.flatMap(m => [m.teamOne.id, m.teamTwo.id]);

    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    const result = getRandomTeamId(mockMatches);

    expect(teamIds).toContain(result);

    vi.restoreAllMocks();
  });

  test('returns different values on multiple calls', () => {
    const ids = new Set();

    for (let i = 0; i < 10; i++) {
      ids.add(getRandomTeamId(mockMatches));
    }

    expect(ids.size).toBeGreaterThan(1);
  });
});
