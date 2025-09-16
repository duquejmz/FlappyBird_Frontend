import { Alias } from '../entities';

export interface IAliasRepository {
  getByName(name: string): Promise<Alias | null>;
  add(alias: Alias): Promise<Alias>;
  getAll(): Promise<Alias[]>;
}
