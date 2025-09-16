import { Injectable } from '@angular/core';
import { Game, GameState } from '../../domain/entities';

export interface IGameRepository {
  saveGame(game: Game): Promise<void>;
  loadGame(): Promise<Game | null>;
  saveGameState(state: GameState): Promise<void>;
  loadGameState(): Promise<GameState | null>;
  clearGameData(): Promise<void>;
}

@Injectable({
  providedIn: 'root'
})
export class GameRepository implements IGameRepository {
  private readonly GAME_KEY = 'flappy-bird-game';
  private readonly STATE_KEY = 'flappy-bird-state';

  async saveGame(game: Game): Promise<void> {
    try {
      const gameData = {
        id: game.id,
        state: game.state,
        score: game.score,
        highScore: game.highScore,
        level: game.level,
        pipes: game.pipes.map(pipe => ({
          id: pipe.id,
          position: { x: pipe.position.x, y: pipe.position.y },
          dimensions: { width: pipe.dimensions.width, height: pipe.dimensions.height },
          gapHeight: pipe.gapHeight,
          gapY: pipe.gapY,
          state: pipe.state,
          speed: pipe.speed,
          hasBeenPassed: pipe.hasBeenPassed
        })),
        player: {
          id: game.player.id,
          position: { x: game.player.position.x, y: game.player.position.y },
          velocity: { x: game.player.velocity.x, y: game.player.velocity.y },
          dimensions: { width: game.player.dimensions.width, height: game.player.dimensions.height },
          state: game.player.state,
          jumpForce: game.player.jumpForce,
          gravity: game.player.gravity,
          maxFallSpeed: game.player.maxFallSpeed
        }
      };
      localStorage.setItem(this.GAME_KEY, JSON.stringify(gameData));
    } catch (error) {
      console.error('Error saving game:', error);
      throw error;
    }
  }

  async loadGame(): Promise<Game | null> {
    try {
      const gameData = localStorage.getItem(this.GAME_KEY);
      if (!gameData) return null;
      
      const parsed = JSON.parse(gameData);
      // Here you would reconstruct the Game entity from the saved data
      // This is a simplified version - you'd need to properly reconstruct all entities
      return null; // Placeholder - implement full reconstruction logic
    } catch (error) {
      console.error('Error loading game:', error);
      return null;
    }
  }

  async saveGameState(state: GameState): Promise<void> {
    try {
      localStorage.setItem(this.STATE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Error saving game state:', error);
      throw error;
    }
  }

  async loadGameState(): Promise<GameState | null> {
    try {
      const stateStr = localStorage.getItem(this.STATE_KEY);
      if (!stateStr) return null;
      return JSON.parse(stateStr) as GameState;
    } catch (error) {
      console.error('Error loading game state:', error);
      return null;
    }
  }

  async clearGameData(): Promise<void> {
    try {
      localStorage.removeItem(this.GAME_KEY);
      localStorage.removeItem(this.STATE_KEY);
    } catch (error) {
      console.error('Error clearing game data:', error);
      throw error;
    }
  }
}
