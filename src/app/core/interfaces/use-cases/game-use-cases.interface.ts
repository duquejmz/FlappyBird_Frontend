import { Observable } from 'rxjs';
import { Game } from '../../../domain/entities/game.entity';
import { Player } from '../../../domain/entities/player.entity';
import { IUseCase } from './use-case.interface';

export interface IStartGameUseCase extends IUseCase<void, Game> {}

export interface IPauseGameUseCase extends IUseCase<void, void> {}

export interface IResumeGameUseCase extends IUseCase<void, void> {}

export interface IEndGameUseCase extends IUseCase<void, void> {}

export interface IUpdatePlayerPositionUseCase extends IUseCase<{ deltaTime: number }, Player> {}

export interface ICheckCollisionUseCase extends IUseCase<{ player: Player }, boolean> {}
