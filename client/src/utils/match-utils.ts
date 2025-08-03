import type { Match } from '@/types';

export function updateScoreByTeamId(matches: Match[], teamId: number): Match[] {
  return matches.map(match => {
    if (match.teamOne.id === teamId) {
      return {
        ...match,
        scoreTeamOne: match.scoreTeamOne + 1
      };
    }

    if (match.teamTwo.id === teamId) {
      return {
        ...match,
        scoreTeamTwo: match.scoreTeamTwo + 1
      };
    }

    return match;
  });
}

export function getRandomTeamId(matches: Match[]): number {
  const ids = matches.flatMap(m => [m.teamOne.id, m.teamTwo.id]);
  const index = Math.floor(Math.random() * ids.length);

  return ids[index];
}
