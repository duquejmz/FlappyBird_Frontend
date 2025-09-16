import { Provider } from '@angular/core';
import { IScoreRepository } from '../../domain/repositories/score.repository';
import { IAliasRepository } from '../../domain/repositories/alias.repository';
import { ISessionRepository } from '../../domain/repositories/session.repository';
import { ScoreRepository } from '../../infrastructure/repositories/score.repository';
import { AliasRepository } from '../../infrastructure/repositories/alias.repository';
import { SessionRepository } from '../../infrastructure/repositories/session.repository';

export const REPOSITORIES_PROVIDERS: Provider[] = [
  {
    provide: 'IScoreRepository',
    useClass: ScoreRepository
  },
  {
    provide: 'IAliasRepository',
    useClass: AliasRepository
  },
  {
    provide: 'ISessionRepository',
    useClass: SessionRepository
  }
];
