import { Injectable } from '@angular/core';
import { Player, PlayerState } from '../../domain/entities';

export interface IPlayerRepository {
  savePlayer(player: Player): Promise<void>;
  loadPlayer(): Promise<Player | null>;
  savePlayerPreferences(preferences: PlayerPreferences): Promise<void>;
  loadPlayerPreferences(): Promise<PlayerPreferences>;
  clearPlayerData(): Promise<void>;
}

export interface PlayerPreferences {
  playerName: string;
  soundEnabled: boolean;
  musicEnabled: boolean;
  difficulty: 'easy' | 'normal' | 'hard';
}

@Injectable({
  providedIn: 'root'
})
export class PlayerRepository implements IPlayerRepository {
  private readonly PLAYER_KEY = 'flappy-bird-player';
  private readonly PREFERENCES_KEY = 'flappy-bird-preferences';

  async savePlayer(player: Player): Promise<void> {
    try {
      const playerData = {
        id: player.id,
        position: { x: player.position.x, y: player.position.y },
        velocity: { x: player.velocity.x, y: player.velocity.y },
        dimensions: { width: player.dimensions.width, height: player.dimensions.height },
        state: player.state,
        jumpForce: player.jumpForce,
        gravity: player.gravity,
        maxFallSpeed: player.maxFallSpeed
      };
      localStorage.setItem(this.PLAYER_KEY, JSON.stringify(playerData));
    } catch (error) {
      console.error('Error saving player:', error);
      throw error;
    }
  }

  async loadPlayer(): Promise<Player | null> {
    try {
      const playerData = localStorage.getItem(this.PLAYER_KEY);
      if (!playerData) return null;
      
      const parsed = JSON.parse(playerData);
      // Here you would reconstruct the Player entity from the saved data
      // This is a simplified version - you'd need to properly reconstruct the entity
      return null; // Placeholder - implement full reconstruction logic
    } catch (error) {
      console.error('Error loading player:', error);
      return null;
    }
  }

  async savePlayerPreferences(preferences: PlayerPreferences): Promise<void> {
    try {
      localStorage.setItem(this.PREFERENCES_KEY, JSON.stringify(preferences));
    } catch (error) {
      console.error('Error saving player preferences:', error);
      throw error;
    }
  }

  async loadPlayerPreferences(): Promise<PlayerPreferences> {
    try {
      const preferencesData = localStorage.getItem(this.PREFERENCES_KEY);
      if (!preferencesData) {
        return {
          playerName: 'Player',
          soundEnabled: true,
          musicEnabled: true,
          difficulty: 'normal'
        };
      }
      return JSON.parse(preferencesData);
    } catch (error) {
      console.error('Error loading player preferences:', error);
      return {
        playerName: 'Player',
        soundEnabled: true,
        musicEnabled: true,
        difficulty: 'normal'
      };
    }
  }

  async clearPlayerData(): Promise<void> {
    try {
      localStorage.removeItem(this.PLAYER_KEY);
      localStorage.removeItem(this.PREFERENCES_KEY);
    } catch (error) {
      console.error('Error clearing player data:', error);
      throw error;
    }
  }
}
