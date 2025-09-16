import { Session } from '../entities';

export interface ISessionRepository {
  add(session: Session): Promise<Session>;
  getById(sessionId: string): Promise<Session | null>;
  getAll(): Promise<Session[]>;
}
