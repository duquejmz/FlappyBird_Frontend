import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { IScoreRepository } from '../../domain/repositories/score.repository';
import { Score } from '../../domain/entities';
import { ScoreDto, ApiResponse } from '../../domain/dtos';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ScoreRepository implements IScoreRepository {
  private readonly baseUrl = `${environment.apiUrl}/scores`;

  constructor(private http: HttpClient) {}

  async registerScore(scoreDto: ScoreDto): Promise<ApiResponse<Score>> {
    const response = await firstValueFrom(
      this.http.post<ApiResponse<Score>>(this.baseUrl, scoreDto)
    );
    
    // Convert the response data to Score entity
    if (response.data) {
      response.data = Score.fromJSON(response.data);
    }
    
    return response;
  }

  async getTopScores(limit: number = 10): Promise<Score[]> {
    const response = await firstValueFrom(
      this.http.get<Score[]>(`${this.baseUrl}/top?limit=${limit}`)
    );
    return response.map(item => Score.fromJSON(item));
  }

  async getScoresByAlias(alias: string): Promise<Score[]> {
    const response = await firstValueFrom(
      this.http.get<Score[]>(`${this.baseUrl}/alias/${alias}`)
    );
    return response.map(item => Score.fromJSON(item));
  }
}
