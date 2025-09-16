import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ScoreUseCase } from '../../../domain/use-cases/score/score.use-case';
import { Score } from '../../../domain/entities';

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="leaderboard-container">
      <!-- Background layers with parallax -->
      <div class="background-layer city"></div>
      <div class="background-layer ground"></div>
      <div class="background-layer clouds"></div>
      
      <div class="leaderboard-content">
        <!-- Header -->
        <div class="header">
          <h1 class="title">Leaderboard</h1>
          <button class="back-button" (click)="goBack()">
            <div class="back-icon">←</div>
          </button>
        </div>
        
        <!-- Loading State -->
        <div class="loading-container" *ngIf="loading">
          <div class="loading-spinner"></div>
          <p class="loading-text">Loading scores...</p>
        </div>
        
        <!-- Scores List -->
        <div class="scores-container" *ngIf="!loading && scores.length > 0">
          <div class="podium" *ngIf="scores.length >= 3">
            <!-- Second Place -->
            <div class="podium-place second" *ngIf="scores[1]">
              <div class="medal silver">2</div>
              <div class="player-name">{{ scores[1].alias }}</div>
              <div class="player-score">{{ scores[1].points }}</div>
            </div>
            
            <!-- First Place -->
            <div class="podium-place first" *ngIf="scores[0]">
              <div class="crown">👑</div>
              <div class="medal gold">1</div>
              <div class="player-name">{{ scores[0].alias }}</div>
              <div class="player-score">{{ scores[0].points }}</div>
            </div>
            
            <!-- Third Place -->
            <div class="podium-place third" *ngIf="scores[2]">
              <div class="medal bronze">3</div>
              <div class="player-name">{{ scores[2].alias }}</div>
              <div class="player-score">{{ scores[2].points }}</div>
            </div>
          </div>
          
          <!-- Rest of scores -->
          <div class="scores-list" *ngIf="scores.length > 3">
            <div class="score-item" 
                 *ngFor="let score of scores.slice(3); let i = index"
                 [class.highlight]="isCurrentPlayer(score)">
              <span class="rank">{{ i + 4 }}</span>
              <span class="name">{{ score.alias }}</span>
              <span class="points">{{ score.points }}</span>
            </div>
          </div>
        </div>
        
        <!-- No Scores State -->
        <div class="no-scores" *ngIf="!loading && scores.length === 0">
          <div class="empty-trophy">🏆</div>
          <h3>No scores yet!</h3>
          <p>Be the first to set a high score</p>
          <button class="play-now-btn" (click)="playNow()">Play Now</button>
        </div>
        
        <!-- Error State -->
        <div class="error-container" *ngIf="error">
          <div class="error-icon">⚠️</div>
          <h3>Oops! Something went wrong</h3>
          <p>{{ error }}</p>
          <button class="retry-btn" (click)="loadScores()">Try Again</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .leaderboard-container {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100vh;
      background: #70C5CE;
      overflow: hidden;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    
    /* Background Layers */
    .background-layer {
      position: absolute;
      width: 100%;
      height: 100%;
    }
    
    .background-layer.city {
      bottom: 0;
      background: linear-gradient(to bottom, 
        #70C5CE 0%, 
        #70C5CE 70%, 
        #88D8A3 70%, 
        #88D8A3 85%, 
        #FAD5A5 85%, 
        #FAD5A5 100%);
    }
    
    .background-layer.city::after {
      content: '';
      position: absolute;
      bottom: 85px;
      left: 0;
      width: 100%;
      height: 60px;
      background-image: 
        repeating-linear-gradient(90deg, 
          #5FB3D4 0px, #5FB3D4 40px, 
          #4A9BC1 40px, #4A9BC1 45px,
          #5FB3D4 45px, #5FB3D4 85px,
          #4A9BC1 85px, #4A9BC1 90px);
    }
    
    .background-layer.ground {
      bottom: 0;
      height: 85px;
      background: #DED895;
      border-top: 3px solid #8BC34A;
    }
    
    .background-layer.clouds {
      background-image: 
        radial-gradient(ellipse 60px 30px at 20% 80%, white 40%, transparent 50%),
        radial-gradient(ellipse 80px 40px at 80% 75%, white 40%, transparent 50%),
        radial-gradient(ellipse 100px 50px at 50% 85%, white 40%, transparent 50%);
      animation: cloudMove 20s linear infinite;
    }
    
    @keyframes cloudMove {
      0% { transform: translateX(-100px); }
      100% { transform: translateX(100px); }
    }
    
    .leaderboard-content {
      position: relative;
      z-index: 10;
      width: 100%;
      max-width: 500px;
      padding: 20px;
      text-align: center;
    }
    
    /* Header */
    .header {
      position: relative;
      margin-bottom: 30px;
    }
    
    .title {
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: clamp(28px, 6vw, 36px);
      font-weight: 900;
      color: white;
      text-shadow: 
        3px 3px 0px #D35400,
        6px 6px 0px rgba(0,0,0,0.2);
      margin: 0;
      letter-spacing: -1px;
    }
    
    .back-button {
      position: absolute;
      top: 50%;
      left: 0;
      transform: translateY(-50%);
      width: 50px;
      height: 50px;
      background: rgba(255,255,255,0.9);
      border: 3px solid #333;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: all 0.1s ease;
    }
    
    .back-button:hover {
      background: white;
      transform: translateY(-50%) scale(1.05);
    }
    
    .back-button:active {
      transform: translateY(-50%) scale(0.95);
    }
    
    .back-icon {
      font-size: 24px;
      font-weight: bold;
      color: #333;
    }
    
    /* Loading State */
    .loading-container {
      text-align: center;
      padding: 40px 20px;
    }
    
    .loading-spinner {
      width: 50px;
      height: 50px;
      border: 4px solid rgba(255,255,255,0.3);
      border-top: 4px solid white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    .loading-text {
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 18px;
      font-weight: 900;
      color: white;
      text-shadow: 2px 2px 0px #333;
      margin: 0;
    }
    
    /* Podium */
    .podium {
      display: flex;
      justify-content: center;
      align-items: end;
      gap: 10px;
      margin-bottom: 30px;
    }
    
    .podium-place {
      display: flex;
      flex-direction: column;
      align-items: center;
      background: white;
      border: 3px solid #333;
      border-radius: 12px;
      padding: 15px 10px;
      min-width: 80px;
      position: relative;
    }
    
    .podium-place.first {
      order: 2;
      background: linear-gradient(135deg, #FFD700, #FFA500);
      transform: scale(1.1);
    }
    
    .podium-place.second {
      order: 1;
      background: linear-gradient(135deg, #C0C0C0, #A0A0A0);
    }
    
    .podium-place.third {
      order: 3;
      background: linear-gradient(135deg, #CD7F32, #B8860B);
    }
    
    .crown {
      position: absolute;
      top: -15px;
      font-size: 24px;
      animation: crownFloat 2s ease-in-out infinite;
    }
    
    @keyframes crownFloat {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-5px); }
    }
    
    .medal {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 18px;
      font-weight: 900;
      color: white;
      text-shadow: 1px 1px 0px rgba(0,0,0,0.5);
      margin-bottom: 10px;
    }
    
    .medal.gold {
      background: linear-gradient(135deg, #FFD700, #B8860B);
      border: 2px solid #B8860B;
    }
    
    .medal.silver {
      background: linear-gradient(135deg, #C0C0C0, #808080);
      border: 2px solid #808080;
    }
    
    .medal.bronze {
      background: linear-gradient(135deg, #CD7F32, #8B4513);
      border: 2px solid #8B4513;
    }
    
    .player-name {
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 12px;
      font-weight: 900;
      color: #333;
      margin-bottom: 5px;
      text-align: center;
      word-break: break-word;
    }
    
    .player-score {
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 14px;
      font-weight: 900;
      color: #D35400;
    }
    
    /* Scores List */
    .scores-list {
      background: rgba(255,255,255,0.95);
      border: 3px solid #333;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 20px;
    }
    
    .score-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px;
      border-bottom: 2px solid #eee;
      font-family: 'Arial Black', Arial, sans-serif;
      font-weight: 900;
    }
    
    .score-item:last-child {
      border-bottom: none;
    }
    
    .score-item.highlight {
      background: #FFD700;
      border-radius: 8px;
    }
    
    .rank {
      font-size: 16px;
      color: #D35400;
      min-width: 30px;
    }
    
    .name {
      flex: 1;
      text-align: left;
      color: #333;
      font-size: 14px;
      margin: 0 10px;
    }
    
    .points {
      font-size: 16px;
      color: #4CAF50;
      min-width: 60px;
      text-align: right;
    }
    
    /* No Scores State */
    .no-scores {
      text-align: center;
      padding: 40px 20px;
    }
    
    .empty-trophy {
      font-size: 64px;
      margin-bottom: 20px;
      opacity: 0.7;
    }
    
    .no-scores h3 {
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 24px;
      font-weight: 900;
      color: white;
      text-shadow: 2px 2px 0px #333;
      margin: 0 0 10px 0;
    }
    
    .no-scores p {
      font-family: Arial, sans-serif;
      font-size: 16px;
      color: rgba(255,255,255,0.9);
      margin: 0 0 30px 0;
    }
    
    .play-now-btn {
      background: #4CAF50;
      border: 3px solid #333;
      border-radius: 8px;
      padding: 12px 24px;
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 16px;
      font-weight: 900;
      color: white;
      text-shadow: 1px 1px 0px #333;
      cursor: pointer;
      transition: all 0.1s ease;
      box-shadow: 0 4px 0 #2E7D32;
    }
    
    .play-now-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 0 #2E7D32;
    }
    
    .play-now-btn:active {
      transform: translateY(2px);
      box-shadow: 0 2px 0 #2E7D32;
    }
    
    /* Error State */
    .error-container {
      text-align: center;
      padding: 40px 20px;
    }
    
    .error-icon {
      font-size: 48px;
      margin-bottom: 20px;
    }
    
    .error-container h3 {
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 20px;
      font-weight: 900;
      color: white;
      text-shadow: 2px 2px 0px #333;
      margin: 0 0 10px 0;
    }
    
    .error-container p {
      font-family: Arial, sans-serif;
      font-size: 14px;
      color: rgba(255,255,255,0.9);
      margin: 0 0 30px 0;
    }
    
    .retry-btn {
      background: #FF6B35;
      border: 3px solid #333;
      border-radius: 8px;
      padding: 10px 20px;
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 14px;
      font-weight: 900;
      color: white;
      text-shadow: 1px 1px 0px #333;
      cursor: pointer;
      transition: all 0.1s ease;
      box-shadow: 0 4px 0 #D35400;
    }
    
    .retry-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 0 #D35400;
    }
    
    .retry-btn:active {
      transform: translateY(2px);
      box-shadow: 0 2px 0 #D35400;
    }
    
    /* Responsive Design */
    @media (max-width: 768px) {
      .leaderboard-content {
        padding: 15px;
      }
      
      .podium {
        gap: 5px;
      }
      
      .podium-place {
        min-width: 70px;
        padding: 12px 8px;
      }
      
      .medal {
        width: 35px;
        height: 35px;
        font-size: 16px;
      }
      
      .player-name {
        font-size: 11px;
      }
      
      .player-score {
        font-size: 12px;
      }
    }
    
    @media (max-width: 480px) {
      .leaderboard-content {
        padding: 10px;
      }
      
      .back-button {
        width: 40px;
        height: 40px;
      }
      
      .back-icon {
        font-size: 20px;
      }
      
      .podium-place {
        min-width: 60px;
        padding: 10px 6px;
      }
      
      .medal {
        width: 30px;
        height: 30px;
        font-size: 14px;
      }
      
      .player-name {
        font-size: 10px;
      }
      
      .player-score {
        font-size: 11px;
      }
    }
  `]
})
export class LeaderboardComponent implements OnInit {
  scores: Score[] = [];
  loading = false;
  error: string | null = null;
  currentPlayerAlias: string | null = null;

  constructor(
    private router: Router,
    private scoreUseCase: ScoreUseCase
  ) {}

  ngOnInit(): void {
    this.loadCurrentPlayer();
    this.loadScores();
  }

  private loadCurrentPlayer(): void {
    // Load current player alias from localStorage or session
    this.currentPlayerAlias = localStorage.getItem('flappybird_player_alias');
  }

  async loadScores(): Promise<void> {
    this.loading = true;
    this.error = null;
    
    try {
      this.scores = await this.scoreUseCase.getTopScores(10);
    } catch (error) {
      console.error('Error loading scores:', error);
      this.error = 'Failed to load scores. Please check your connection.';
    } finally {
      this.loading = false;
    }
  }

  isCurrentPlayer(score: Score): boolean {
    return this.currentPlayerAlias !== null && score.alias === this.currentPlayerAlias;
  }

  playNow(): void {
    this.router.navigate(['/game']);
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
