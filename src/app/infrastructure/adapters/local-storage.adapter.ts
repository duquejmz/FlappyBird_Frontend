import { Injectable } from '@angular/core';

export interface IStorageAdapter {
  setItem(key: string, value: string): void;
  getItem(key: string): string | null;
  removeItem(key: string): void;
  clear(): void;
  key(index: number): string | null;
  get length(): number;
}

@Injectable({
  providedIn: 'root'
})
export class LocalStorageAdapter implements IStorageAdapter {
  private isAvailable(): boolean {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  }

  setItem(key: string, value: string): void {
    if (this.isAvailable()) {
      try {
        localStorage.setItem(key, value);
      } catch (error) {
        console.error('Error setting localStorage item:', error);
      }
    }
  }

  getItem(key: string): string | null {
    if (this.isAvailable()) {
      try {
        return localStorage.getItem(key);
      } catch (error) {
        console.error('Error getting localStorage item:', error);
        return null;
      }
    }
    return null;
  }

  removeItem(key: string): void {
    if (this.isAvailable()) {
      try {
        localStorage.removeItem(key);
      } catch (error) {
        console.error('Error removing localStorage item:', error);
      }
    }
  }

  clear(): void {
    if (this.isAvailable()) {
      try {
        localStorage.clear();
      } catch (error) {
        console.error('Error clearing localStorage:', error);
      }
    }
  }

  key(index: number): string | null {
    if (this.isAvailable()) {
      try {
        return localStorage.key(index);
      } catch (error) {
        console.error('Error getting localStorage key:', error);
        return null;
      }
    }
    return null;
  }

  get length(): number {
    if (this.isAvailable()) {
      try {
        return localStorage.length;
      } catch (error) {
        console.error('Error getting localStorage length:', error);
        return 0;
      }
    }
    return 0;
  }
}
