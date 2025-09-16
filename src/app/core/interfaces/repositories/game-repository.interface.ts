import { Observable } from 'rxjs';
import { Game } from '../../../domain/entities/game.entity';

export interface IGameRepository {
  saveGameState(game: Game): Observable<void>;
  loadGameState(): Observable<Game | null>;
  clearGameState(): Observable<void>;
}
