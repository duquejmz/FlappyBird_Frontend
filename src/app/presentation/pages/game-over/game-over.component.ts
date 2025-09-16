import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-game-over',
  standalone: true,
  template: `
    <div class="game-over-container">
      <div class="game-over-modal">
        <h1>Game Over!</h1>
        <div class="final-score">
          <p>Final Score: <span class="score">{{ finalScore }}</span></p>
          <p *ngIf="isNewHighScore" class="high-score">New High Score!</p>
        </div>
        <div class="buttons">
          <button (click)="playAgain()" class="play-again-btn">Play Again</button>
          <button (click)="goToMenu()" class="menu-btn">Main Menu</button>
          <button (click)="showLeaderboard()" class="leaderboard-btn">Leaderboard</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .game-over-container {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
      background: rgba(0, 0, 0, 0.8);
    }
    
    .game-over-modal {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      text-align: center;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      min-width: 300px;
    }
    
    h1 {
      color: #ff6b35;
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }
    
    .final-score {
      margin: 1.5rem 0;
    }
    
    .score {
      font-size: 2rem;
      font-weight: bold;
      color: #4a90e2;
    }
    
    .high-score {
      color: #ff6b35;
      font-weight: bold;
      margin-top: 0.5rem;
    }
    
    .buttons {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-top: 2rem;
    }
    
    button {
      padding: 1rem 2rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1.1rem;
      transition: all 0.3s ease;
    }
    
    .play-again-btn {
      background: #4a90e2;
      color: white;
    }
    
    .menu-btn {
      background: #6c757d;
      color: white;
    }
    
    .leaderboard-btn {
      background: #ff6b35;
      color: white;
    }
    
    button:hover {
      transform: translateY(-2px);
      opacity: 0.9;
    }
  `]
})
export class GameOverComponent {
  finalScore = 0;
  isNewHighScore = false;

  constructor(private router: Router) {}

  playAgain(): void {
    this.router.navigate(['/game']);
  }

  goToMenu(): void {
    this.router.navigate(['/menu']);
  }

  showLeaderboard(): void {
    this.router.navigate(['/leaderboard']);
  }
}
