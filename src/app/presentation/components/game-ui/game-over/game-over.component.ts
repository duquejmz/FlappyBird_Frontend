import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../shared/button/button.component';

@Component({
  selector: 'app-game-over',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <div class="game-over-container">
      <div class="game-over-content">
        <h1 class="game-over-title">Game Over</h1>
        
        <div class="score-section">
          <div class="final-score">
            <span class="score-label">Final Score</span>
            <span class="score-value">{{ finalScore }}</span>
          </div>
          
          <div class="high-score" *ngIf="isNewHighScore">
            <span class="new-record">🎉 New High Score! 🎉</span>
          </div>
          
          <div class="high-score" *ngIf="!isNewHighScore">
            <span class="score-label">Best Score</span>
            <span class="score-value">{{ highScore }}</span>
          </div>
        </div>
        
        <div class="actions">
          <app-button variant="primary" (clicked)="onRestart()">
            Play Again
          </app-button>
          <app-button variant="secondary" (clicked)="onMenu()">
            Main Menu
          </app-button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .game-over-container {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }
    
    .game-over-content {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 40px;
      border-radius: 20px;
      text-align: center;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
      animation: slideIn 0.5s ease-out;
      max-width: 400px;
      width: 90%;
    }
    
    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-50px) scale(0.8);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
    
    .game-over-title {
      color: white;
      font-size: 48px;
      margin: 0 0 30px 0;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    }
    
    .score-section {
      margin-bottom: 30px;
    }
    
    .final-score, .high-score {
      margin-bottom: 15px;
    }
    
    .score-label {
      display: block;
      color: rgba(255, 255, 255, 0.8);
      font-size: 16px;
      margin-bottom: 5px;
    }
    
    .score-value {
      display: block;
      color: white;
      font-size: 36px;
      font-weight: bold;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    }
    
    .new-record {
      color: #FFD700;
      font-size: 20px;
      font-weight: bold;
      animation: pulse 1s infinite;
    }
    
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    
    .actions {
      display: flex;
      gap: 15px;
      justify-content: center;
      flex-wrap: wrap;
    }
  `]
})
export class GameOverComponent {
  @Input() finalScore: number = 0;
  @Input() highScore: number = 0;
  @Output() restart = new EventEmitter<void>();
  @Output() menu = new EventEmitter<void>();

  get isNewHighScore(): boolean {
    return this.finalScore > this.highScore;
  }

  onRestart(): void {
    this.restart.emit();
  }

  onMenu(): void {
    this.menu.emit();
  }
}
