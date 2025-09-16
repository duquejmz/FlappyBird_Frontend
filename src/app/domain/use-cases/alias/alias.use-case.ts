import { Injectable, Inject } from '@angular/core';
import { IAliasRepository } from '../../repositories/alias.repository';
import { Alias } from '../../entities';

@Injectable({
  providedIn: 'root'
})
export class AliasUseCase {
  constructor(@Inject('IAliasRepository') private aliasRepository: IAliasRepository) {}

  async getByName(name: string): Promise<Alias | null> {
    return await this.aliasRepository.getByName(name);
  }

  async add(alias: Alias): Promise<Alias> {
    return await this.aliasRepository.add(alias);
  }

  async getAll(): Promise<Alias[]> {
    return await this.aliasRepository.getAll();
  }
}
