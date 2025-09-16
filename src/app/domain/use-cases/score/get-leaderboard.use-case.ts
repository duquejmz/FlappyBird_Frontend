import { Injectable, Inject } from '@angular/core';
import { Observable } from 'rxjs';
import { IGetLeaderboardUseCase } from '../../../core/interfaces/use-cases/score-use-cases.interface';
import { IScoreRepository } from '../../../core/interfaces/repositories/score-repository.interface';
import { SCORE_REPOSITORY_TOKEN } from '../../../core/constants/injection-tokens.constants';
import { Score } from '../../entities/score.entity';

@Injectable({
  providedIn: 'root'
})
export class GetLeaderboardUseCase implements IGetLeaderboardUseCase {
  constructor(
    @Inject(SCORE_REPOSITORY_TOKEN) private scoreRepository: IScoreRepository
  ) {}

  execute(request: { limit?: number }): Observable<Score[]> {
    return this.scoreRepository.getLeaderboard(request.limit || 10);
  }
}
