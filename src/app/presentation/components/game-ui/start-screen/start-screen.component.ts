import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../shared/button/button.component';

@Component({
  selector: 'app-start-screen',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <div class="start-screen">
      <div class="start-content">
        <h1 class="game-title">Flappy Bird</h1>
        <div class="game-logo">🐦</div>
        
        <div class="instructions">
          <p>Press SPACE or click to jump</p>
          <p>Avoid the pipes and get the highest score!</p>
        </div>
        
        <div class="start-actions">
          <app-button variant="primary" (clicked)="onStart()">
            Start Game
          </app-button>
          <app-button variant="secondary" (clicked)="onLeaderboard()">
            Leaderboard
          </app-button>
        </div>
        
        <div class="high-score" *ngIf="highScore > 0">
          <p>High Score: {{ highScore }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .start-screen {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }
    
    .start-content {
      text-align: center;
      color: white;
      max-width: 400px;
      width: 90%;
      animation: fadeInUp 1s ease-out;
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .game-title {
      font-size: 48px;
      margin: 0 0 20px 0;
      text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.3);
      font-weight: bold;
    }
    
    .game-logo {
      font-size: 80px;
      margin-bottom: 30px;
      animation: bounce 2s infinite;
    }
    
    @keyframes bounce {
      0%, 20%, 50%, 80%, 100% {
        transform: translateY(0);
      }
      40% {
        transform: translateY(-10px);
      }
      60% {
        transform: translateY(-5px);
      }
    }
    
    .instructions {
      margin-bottom: 30px;
      font-size: 16px;
      line-height: 1.5;
    }
    
    .instructions p {
      margin: 5px 0;
      color: rgba(255, 255, 255, 0.9);
    }
    
    .start-actions {
      display: flex;
      flex-direction: column;
      gap: 15px;
      margin-bottom: 20px;
    }
    
    .high-score {
      font-size: 18px;
      font-weight: bold;
      color: #FFD700;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    }
    
    .high-score p {
      margin: 0;
    }
  `]
})
export class StartScreenComponent {
  @Input() highScore: number = 0;
  @Output() start = new EventEmitter<void>();
  @Output() leaderboard = new EventEmitter<void>();

  onStart(): void {
    this.start.emit();
  }

  onLeaderboard(): void {
    this.leaderboard.emit();
  }
}
