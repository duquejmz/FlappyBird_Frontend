import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ScoreRequest {
  alias: string;
  points: number;
  startedAt: string;
  endedAt: string;
}

export interface ScoreResponse {
  id: string;
  alias: string;
  points: number;
  startedAt: string;
  endedAt: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class ScoreService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  submitScore(scoreData: ScoreRequest): Observable<ScoreResponse> {
    return this.http.post<ScoreResponse>(`${this.apiUrl}/scores`, scoreData);
  }

  getScores(): Observable<ScoreResponse[]> {
    return this.http.get<ScoreResponse[]>(`${this.apiUrl}/scores`);
  }
}
