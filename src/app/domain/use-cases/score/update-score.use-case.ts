import { Injectable, Inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { IUpdateScoreUseCase } from '../../../core/interfaces/use-cases/score-use-cases.interface';
import { IGameRepository } from '../../../core/interfaces/repositories/game-repository.interface';
import { GAME_REPOSITORY_TOKEN } from '../../../core/constants/injection-tokens.constants';

@Injectable({
  providedIn: 'root'
})
export class UpdateScoreUseCase implements IUpdateScoreUseCase {
  constructor(
    @Inject(GAME_REPOSITORY_TOKEN) private gameRepository: IGameRepository
  ) {}

  execute(request: { points: number }): Observable<number> {
    return this.gameRepository.loadGameState().pipe(
      switchMap(game => {
        if (game && game.isPlaying()) {
          game.incrementScore(request.points);
          
          return this.gameRepository.saveGameState(game).pipe(
            () => of(game.score)
          );
        }
        
        return of(0);
      })
    );
  }
}
