import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly PREFIX = 'flappy-bird-';

  // Generic storage methods
  setItem<T>(key: string, value: T): void {
    try {
      const serializedValue = JSON.stringify(value);
      localStorage.setItem(this.PREFIX + key, serializedValue);
    } catch (error) {
      console.error(`Error saving to localStorage with key ${key}:`, error);
    }
  }

  getItem<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(this.PREFIX + key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error reading from localStorage with key ${key}:`, error);
      return null;
    }
  }

  removeItem(key: string): void {
    try {
      localStorage.removeItem(this.PREFIX + key);
    } catch (error) {
      console.error(`Error removing from localStorage with key ${key}:`, error);
    }
  }

  clear(): void {
    try {
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(this.PREFIX)) {
          localStorage.removeItem(key);
        }
      });
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }

  // Check if localStorage is available
  isAvailable(): boolean {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  }

  // Get all keys with the app prefix
  getAllKeys(): string[] {
    try {
      const keys = Object.keys(localStorage);
      return keys
        .filter(key => key.startsWith(this.PREFIX))
        .map(key => key.replace(this.PREFIX, ''));
    } catch (error) {
      console.error('Error getting all keys:', error);
      return [];
    }
  }

  // Get storage usage information
  getStorageInfo(): { used: number; available: number; percentage: number } {
    try {
      let used = 0;
      const keys = Object.keys(localStorage);
      
      keys.forEach(key => {
        if (key.startsWith(this.PREFIX)) {
          used += localStorage.getItem(key)?.length || 0;
        }
      });

      // Rough estimate of localStorage limit (usually 5-10MB)
      const available = 5 * 1024 * 1024; // 5MB
      const percentage = (used / available) * 100;

      return { used, available, percentage };
    } catch (error) {
      console.error('Error getting storage info:', error);
      return { used: 0, available: 0, percentage: 0 };
    }
  }

  // Specific game data methods
  saveGameData(data: any): void {
    this.setItem('game-data', data);
  }

  loadGameData(): any {
    return this.getItem('game-data');
  }

  saveSettings(settings: any): void {
    this.setItem('settings', settings);
  }

  loadSettings(): any {
    return this.getItem('settings') || {
      soundEnabled: true,
      musicEnabled: true,
      difficulty: 'normal'
    };
  }

  saveHighScore(score: number): void {
    const currentHighScore = this.getHighScore();
    if (score > currentHighScore) {
      this.setItem('high-score', score);
    }
  }

  getHighScore(): number {
    return this.getItem<number>('high-score') || 0;
  }

  saveLeaderboard(scores: any[]): void {
    this.setItem('leaderboard', scores);
  }

  getLeaderboard(): any[] {
    return this.getItem<any[]>('leaderboard') || [];
  }
}
