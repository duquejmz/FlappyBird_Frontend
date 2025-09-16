import { Player } from '../../../domain/entities/player.entity';
import { Pipe } from '../../../domain/entities/pipe.entity';

export interface ICollisionDetectionService {
  checkPlayerPipeCollision(player: Player, pipes: Pipe[]): boolean;
  checkPlayerGroundCollision(player: Player, groundHeight: number): boolean;
  checkPlayerCeilingCollision(player: Player): boolean;
  checkPipePassedPlayer(player: Player, pipes: Pipe[]): Pipe[];
}
