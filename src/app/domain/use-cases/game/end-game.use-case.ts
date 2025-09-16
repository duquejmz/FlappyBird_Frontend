import { Injectable, Inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { IEndGameUseCase } from '../../../core/interfaces/use-cases/game-use-cases.interface';
import { IGameRepository } from '../../../core/interfaces/repositories/game-repository.interface';
import { IScoreRepository } from '../../../core/interfaces/repositories/score-repository.interface';
import { GAME_REPOSITORY_TOKEN, SCORE_REPOSITORY_TOKEN } from '../../../core/constants/injection-tokens.constants';

@Injectable({
  providedIn: 'root'
})
export class EndGameUseCase implements IEndGameUseCase {
  constructor(
    @Inject(GAME_REPOSITORY_TOKEN) private gameRepository: IGameRepository,
    @Inject(SCORE_REPOSITORY_TOKEN) private scoreRepository: IScoreRepository
  ) {}

  execute(): Observable<void> {
    return this.gameRepository.loadGameState().pipe(
      switchMap(game => {
        if (game && (game.state === 'playing' || game.state === 'paused')) {
          game.end();
          
          // Save final score if it's a high score
          if (game.score > game.highScore) {
            return this.scoreRepository.saveScore({
              id: crypto.randomUUID(),
              value: game.score,
              playerName: 'Player',
              timestamp: new Date(),
              gameId: game.id,
              playTime: game.getPlayTime(),
              difficulty: game.difficulty
            }).pipe(
              switchMap(() => this.gameRepository.saveGameState(game))
            );
          } else {
            return this.gameRepository.saveGameState(game);
          }
        }
        return of(void 0);
      })
    );
  }
}
