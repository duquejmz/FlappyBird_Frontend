import { Injectable, Inject } from '@angular/core';
import { IScoreRepository } from '../../repositories/score.repository';
import { IAliasRepository } from '../../repositories/alias.repository';
import { ISessionRepository } from '../../repositories/session.repository';
import { Score, Alias, Session } from '../../entities';
import { ScoreDto, ApiResponse } from '../../dtos';

@Injectable({
  providedIn: 'root'
})
export class ScoreUseCase {
  constructor(
    @Inject('IScoreRepository') private scoreRepository: IScoreRepository,
    @Inject('IAliasRepository') private aliasRepository: IAliasRepository,
    @Inject('ISessionRepository') private sessionRepository: ISessionRepository
  ) {}

  async registerScore(scoreDto: ScoreDto): Promise<ApiResponse<Score>> {
    return await this.scoreRepository.registerScore(scoreDto);
  }

  async getTopScores(limit: number = 10): Promise<Score[]> {
    return await this.scoreRepository.getTopScores(limit);
  }

  async getScoresByAlias(alias: string): Promise<Score[]> {
    return await this.scoreRepository.getScoresByAlias(alias);
  }
}
