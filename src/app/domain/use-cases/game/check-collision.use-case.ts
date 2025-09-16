import { Injectable, Inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { ICheckCollisionUseCase } from '../../../core/interfaces/use-cases/game-use-cases.interface';
import { IGameRepository } from '../../../core/interfaces/repositories/game-repository.interface';
import { ICollisionDetectionService } from '../../../core/interfaces/services/collision-detection.service.interface';
import { GAME_REPOSITORY_TOKEN, COLLISION_DETECTION_SERVICE_TOKEN } from '../../../core/constants/injection-tokens.constants';
import { Player } from '../../entities/player.entity';
import { GAME_CONFIG } from '../../../core/constants/game.constants';

@Injectable({
  providedIn: 'root'
})
export class CheckCollisionUseCase implements ICheckCollisionUseCase {
  constructor(
    @Inject(GAME_REPOSITORY_TOKEN) private gameRepository: IGameRepository,
    @Inject(COLLISION_DETECTION_SERVICE_TOKEN) private collisionService: ICollisionDetectionService
  ) {}

  execute(request: { player: Player }): Observable<boolean> {
    return this.gameRepository.loadGameState().pipe(
      switchMap(game => {
        if (!game || !game.isPlaying()) {
          return of(false);
        }

        const player = request.player;
        let hasCollision = false;

        // Check collision with pipes
        if (this.collisionService.checkPlayerPipeCollision(player, game.pipes)) {
          hasCollision = true;
        }

        // Check collision with ground
        if (this.collisionService.checkPlayerGroundCollision(player, GAME_CONFIG.CANVAS.HEIGHT - 50)) {
          hasCollision = true;
        }

        // Check collision with ceiling
        if (this.collisionService.checkPlayerCeilingCollision(player)) {
          hasCollision = true;
        }

        // If collision detected, end the game
        if (hasCollision) {
          player.die();
          game.end();
          return this.gameRepository.saveGameState(game).pipe(
            () => of(true)
          );
        }

        return of(false);
      })
    );
  }
}
