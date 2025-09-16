import { Injectable, Inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { IPauseGameUseCase } from '../../../core/interfaces/use-cases/game-use-cases.interface';
import { IGameRepository } from '../../../core/interfaces/repositories/game-repository.interface';
import { GAME_REPOSITORY_TOKEN } from '../../../core/constants/injection-tokens.constants';

@Injectable({
  providedIn: 'root'
})
export class PauseGameUseCase implements IPauseGameUseCase {
  constructor(
    @Inject(GAME_REPOSITORY_TOKEN) private gameRepository: IGameRepository
  ) {}

  execute(): Observable<void> {
    return this.gameRepository.loadGameState().pipe(
      switchMap(game => {
        if (game && game.isPlaying()) {
          game.pause();
          return this.gameRepository.saveGameState(game);
        }
        return of(void 0);
      })
    );
  }
}
