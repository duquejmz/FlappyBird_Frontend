import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';
import { ISessionRepository } from '../../domain/repositories/session.repository';
import { Session } from '../../domain/entities';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SessionRepository implements ISessionRepository {
  private readonly baseUrl = `${environment.apiUrl}/sessions`;

  constructor(private http: HttpClient) {}

  async add(session: Session): Promise<Session> {
    const response = await firstValueFrom(
      this.http.post<Session>(this.baseUrl, session.toJSON())
    );
    return Session.fromJSON(response);
  }

  async getById(sessionId: string): Promise<Session | null> {
    try {
      const response = await firstValueFrom(
        this.http.get<Session>(`${this.baseUrl}/${sessionId}`)
      );
      return Session.fromJSON(response);
    } catch {
      return null;
    }
  }

  async getAll(): Promise<Session[]> {
    const response = await firstValueFrom(
      this.http.get<Session[]>(this.baseUrl)
    );
    return response.map(item => Session.fromJSON(item));
  }
}
