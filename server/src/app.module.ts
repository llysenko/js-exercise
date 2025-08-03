import { Module } from '@nestjs/common';
import { MatchModule } from './match/match.module.js';

@Module({
  imports: [MatchModule],
  controllers: [],
  providers: []
})
export class AppModule {}
