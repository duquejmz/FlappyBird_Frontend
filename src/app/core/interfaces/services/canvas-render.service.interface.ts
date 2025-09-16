import { Player } from '../../../domain/entities/player.entity';
import { Pipe } from '../../../domain/entities/pipe.entity';

export interface ICanvasRenderService {
  initializeCanvas(canvasElement: HTMLCanvasElement): void;
  clearCanvas(): void;
  renderBackground(): void;
  renderPlayer(player: Player): void;
  renderPipes(pipes: Pipe[]): void;
  renderScore(score: number): void;
  renderGameOver(): void;
  renderPauseMenu(): void;
  getCanvasSize(): { width: number; height: number };
}
