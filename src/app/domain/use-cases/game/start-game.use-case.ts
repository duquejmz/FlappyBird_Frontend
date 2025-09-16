import { Injectable, Inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { IStartGameUseCase } from '../../../core/interfaces/use-cases/game-use-cases.interface';
import { IGameRepository } from '../../../core/interfaces/repositories/game-repository.interface';
import { GAME_REPOSITORY_TOKEN } from '../../../core/constants/injection-tokens.constants';
import { Game } from '../../entities/game.entity';
import { Player } from '../../entities/player.entity';

@Injectable({
  providedIn: 'root'
})
export class StartGameUseCase implements IStartGameUseCase {
  constructor(
    @Inject(GAME_REPOSITORY_TOKEN) private gameRepository: IGameRepository
  ) {}

  execute(): Observable<Game> {
    const newGame = new Game();
    newGame.start();
    
    return this.gameRepository.saveGameState(newGame).pipe(
      // Return the new game after saving
      () => of(newGame)
    );
  }
}
