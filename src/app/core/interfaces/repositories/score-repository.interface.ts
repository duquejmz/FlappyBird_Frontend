import { Observable } from 'rxjs';
import { Score } from '../../../domain/entities/score.entity';

export interface IScoreRepository {
  saveScore(score: Score): Observable<void>;
  getHighScore(): Observable<number>;
  getLeaderboard(limit?: number): Observable<Score[]>;
  clearScores(): Observable<void>;
}
