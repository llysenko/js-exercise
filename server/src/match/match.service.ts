import { Injectable } from '@nestjs/common';

import { Match } from './match.model.js';

const matches = [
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
  },
  {
    id: 3,
    teamOne: { id: 5, name: 'Argentina' },
    teamTwo: { id: 6, name: 'Uruguay' },
    scoreTeamOne: 0,
    scoreTeamTwo: 0
  }
];

@Injectable()
export class MatchService {
  getMatches(): Promise<Match[]> {
    return Promise.resolve(matches);
  }
}
