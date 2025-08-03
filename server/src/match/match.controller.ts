import { Controller, Get } from '@nestjs/common';

import { Match } from './match.model.js';
import { MatchService } from './match.service.js';

@Controller('api/matches')
export class MatchController {
  constructor(private readonly matchService: MatchService) {}

  @Get()
  getMatches(): Promise<Match[]> {
    return this.matchService.getMatches();
  }
}
