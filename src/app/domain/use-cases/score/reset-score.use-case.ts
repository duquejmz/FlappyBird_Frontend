import { Injectable, Inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { IResetScoreUseCase } from '../../../core/interfaces/use-cases/score-use-cases.interface';
import { IGameRepository } from '../../../core/interfaces/repositories/game-repository.interface';
import { GAME_REPOSITORY_TOKEN } from '../../../core/constants/injection-tokens.constants';

@Injectable({
  providedIn: 'root'
})
export class ResetScoreUseCase implements IResetScoreUseCase {
  constructor(
    @Inject(GAME_REPOSITORY_TOKEN) private gameRepository: IGameRepository
  ) {}

  execute(): Observable<void> {
    return this.gameRepository.loadGameState().pipe(
      switchMap(game => {
        if (game) {
          game.score = 0;
          return this.gameRepository.saveGameState(game);
        }
        return of(void 0);
      })
    );
  }
}
