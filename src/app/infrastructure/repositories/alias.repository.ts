import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';
import { IAliasRepository } from '../../domain/repositories/alias.repository';
import { Alias } from '../../domain/entities';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AliasRepository implements IAliasRepository {
  private readonly baseUrl = `${environment.apiUrl}/aliases`;

  constructor(private http: HttpClient) {}

  async getByName(name: string): Promise<Alias | null> {
    try {
      const response = await firstValueFrom(
        this.http.get<Alias>(`${this.baseUrl}/${name}`)
      );
      return Alias.fromJSON(response);
    } catch {
      return null;
    }
  }

  async add(alias: Alias): Promise<Alias> {
    const response = await firstValueFrom(
      this.http.post<Alias>(this.baseUrl, alias.toJSON())
    );
    return Alias.fromJSON(response);
  }

  async getAll(): Promise<Alias[]> {
    const response = await firstValueFrom(
      this.http.get<Alias[]>(this.baseUrl)
    );
    return response.map(item => Alias.fromJSON(item));
  }
}
