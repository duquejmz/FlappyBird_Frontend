import { Injectable, Inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { IUpdatePlayerPositionUseCase } from '../../../core/interfaces/use-cases/game-use-cases.interface';
import { IGameRepository } from '../../../core/interfaces/repositories/game-repository.interface';
import { GAME_REPOSITORY_TOKEN } from '../../../core/constants/injection-tokens.constants';
import { Player } from '../../entities/player.entity';
import { GAME_CONFIG } from '../../../core/constants/game.constants';

@Injectable({
  providedIn: 'root'
})
export class UpdatePlayerPositionUseCase implements IUpdatePlayerPositionUseCase {
  constructor(
    @Inject(GAME_REPOSITORY_TOKEN) private gameRepository: IGameRepository
  ) {}

  execute(request: { deltaTime: number }): Observable<Player> {
    return this.gameRepository.loadGameState().pipe(
      switchMap(game => {
        if (game && game.isPlaying() && game.player.isAlive()) {
          const player = game.player;
          
          // Apply gravity
          player.applyGravity(GAME_CONFIG.PLAYER.GRAVITY);
          
          // Limit fall speed
          if (player.velocity.y > GAME_CONFIG.PLAYER.MAX_FALL_SPEED) {
            player.velocity.y = GAME_CONFIG.PLAYER.MAX_FALL_SPEED;
          }
          
          // Update position
          player.updatePosition(request.deltaTime);
          
          // Update rotation based on velocity
          player.updateRotation();
          
          // Update animation frame
          player.updateAnimation();
          
          // Save updated game state
          return this.gameRepository.saveGameState(game).pipe(
            () => of(player)
          );
        }
        
        return of(new Player()); // Return default player if no active game
      })
    );
  }
}
