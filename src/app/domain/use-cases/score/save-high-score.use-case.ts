import { Injectable, Inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ISaveHighScoreUseCase } from '../../../core/interfaces/use-cases/score-use-cases.interface';
import { IScoreRepository } from '../../../core/interfaces/repositories/score-repository.interface';
import { SCORE_REPOSITORY_TOKEN } from '../../../core/constants/injection-tokens.constants';
import { Score } from '../../entities/score.entity';

@Injectable({
  providedIn: 'root'
})
export class SaveHighScoreUseCase implements ISaveHighScoreUseCase {
  constructor(
    @Inject(SCORE_REPOSITORY_TOKEN) private scoreRepository: IScoreRepository
  ) {}

  execute(request: { score: number; playerName?: string }): Observable<void> {
    const newScore = new Score(
      crypto.randomUUID(),
      request.score,
      request.playerName || 'Anonymous',
      new Date(),
      '',
      0,
      1
    );

    return this.scoreRepository.saveScore(newScore);
  }
}
