import { Injectable } from '@angular/core';
import { Score } from '../../domain/entities';

export interface IScoreRepository {
  saveScore(score: Score): Promise<void>;
  getHighScore(): Promise<number>;
  getLeaderboard(limit?: number): Promise<Score[]>;
  clearScores(): Promise<void>;
}

@Injectable({
  providedIn: 'root'
})
export class ScoreRepository implements IScoreRepository {
  private readonly HIGH_SCORE_KEY = 'flappy-bird-high-score';
  private readonly LEADERBOARD_KEY = 'flappy-bird-leaderboard';

  async saveScore(score: Score): Promise<void> {
    try {
      // Save to leaderboard
      const leaderboard = await this.getLeaderboard();
      const scoreData = {
        id: score.id,
        value: score.value,
        timestamp: score.timestamp,
        playerName: score.playerName || 'Anonymous'
      };
      
      leaderboard.push(scoreData as Score);
      leaderboard.sort((a, b) => b.value - a.value);
      
      // Keep only top 10 scores
      const topScores = leaderboard.slice(0, 10);
      localStorage.setItem(this.LEADERBOARD_KEY, JSON.stringify(topScores));

      // Update high score if necessary
      const currentHighScore = await this.getHighScore();
      if (score.value > currentHighScore) {
        localStorage.setItem(this.HIGH_SCORE_KEY, score.value.toString());
      }
    } catch (error) {
      console.error('Error saving score:', error);
      throw error;
    }
  }

  async getHighScore(): Promise<number> {
    try {
      const highScore = localStorage.getItem(this.HIGH_SCORE_KEY);
      return highScore ? parseInt(highScore, 10) : 0;
    } catch (error) {
      console.error('Error getting high score:', error);
      return 0;
    }
  }

  async getLeaderboard(limit: number = 10): Promise<Score[]> {
    try {
      const leaderboardData = localStorage.getItem(this.LEADERBOARD_KEY);
      if (!leaderboardData) return [];
      
      const scores = JSON.parse(leaderboardData);
      return scores.slice(0, limit);
    } catch (error) {
      console.error('Error getting leaderboard:', error);
      return [];
    }
  }

  async clearScores(): Promise<void> {
    try {
      localStorage.removeItem(this.HIGH_SCORE_KEY);
      localStorage.removeItem(this.LEADERBOARD_KEY);
    } catch (error) {
      console.error('Error clearing scores:', error);
      throw error;
    }
  }
}
