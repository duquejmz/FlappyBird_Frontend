import { Observable } from 'rxjs';
import { Score } from '../../../domain/entities/score.entity';
import { IUseCase } from './use-case.interface';

export interface IUpdateScoreUseCase extends IUseCase<{ points: number }, number> {}

export interface ISaveHighScoreUseCase extends IUseCase<{ score: number; playerName?: string }, void> {}

export interface IGetLeaderboardUseCase extends IUseCase<{ limit?: number }, Score[]> {}

export interface IResetScoreUseCase extends IUseCase<void, void> {}
