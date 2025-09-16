import { Injectable, Inject } from '@angular/core';
import { ISessionRepository } from '../../repositories/session.repository';
import { Session } from '../../entities';

@Injectable({
  providedIn: 'root'
})
export class SessionUseCase {
  constructor(@Inject('ISessionRepository') private sessionRepository: ISessionRepository) {}

  async add(session: Session): Promise<Session> {
    return await this.sessionRepository.add(session);
  }

  async getById(sessionId: string): Promise<Session | null> {
    return await this.sessionRepository.getById(sessionId);
  }

  async getAll(): Promise<Session[]> {
    return await this.sessionRepository.getAll();
  }
}
