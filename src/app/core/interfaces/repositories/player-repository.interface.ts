import { Observable } from 'rxjs';
import { Player } from '../../../domain/entities/player.entity';

export interface IPlayerRepository {
  savePlayerData(player: Player): Observable<void>;
  loadPlayerData(): Observable<Player | null>;
  savePlayerSettings(settings: any): Observable<void>;
  loadPlayerSettings(): Observable<any>;
}
