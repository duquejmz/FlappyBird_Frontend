import { Injectable, Inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { IGameRepository } from '../../../core/interfaces/repositories/game-repository.interface';
import { GAME_REPOSITORY_TOKEN } from '../../../core/constants/injection-tokens.constants';
import { GAME_CONFIG } from '../../../core/constants/game.constants';

@Injectable({
  providedIn: 'root'
})
export class JumpPlayerUseCase {
  constructor(
    @Inject(GAME_REPOSITORY_TOKEN) private gameRepository: IGameRepository
  ) {}

  execute(): Observable<void> {
    return this.gameRepository.loadGameState().pipe(
      switchMap(game => {
        if (game && game.isPlaying() && game.player.isAlive()) {
          game.player.jump(GAME_CONFIG.PLAYER.JUMP_STRENGTH);
          return this.gameRepository.saveGameState(game);
        }
        return of(void 0);
      })
    );
  }
}
