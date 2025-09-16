import { Score } from '../entities';
import { ScoreDto, ApiResponse } from '../dtos';

export interface IScoreRepository {
  registerScore(scoreDto: ScoreDto): Promise<ApiResponse<Score>>;
  getTopScores(limit?: number): Promise<Score[]>;
  getScoresByAlias(alias: string): Promise<Score[]>;
}
