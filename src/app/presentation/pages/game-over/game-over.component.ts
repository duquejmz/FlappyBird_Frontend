import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScoreUseCase } from '../../../domain/use-cases/score/score.use-case';
import { Score } from '../../../domain/entities';
import { ScoreDto } from '../../../domain/dtos';

@Component({
  selector: 'app-game-over',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="game-over-container">
      <div class="game-over-modal">
        <h1>Game Over!</h1>
        <div class="final-score">
          <p>Final Score: <span class="score">{{ finalScore }}</span></p>
          <p *ngIf="isNewHighScore" class="high-score">New High Score!</p>
        </div>
        
        <div class="player-input" *ngIf="!scoreSubmitted">
          <label for="playerAlias">Enter your alias:</label>
          <input 
            id="playerAlias" 
            type="text" 
            [(ngModel)]="playerAlias" 
            placeholder="Your name"
            maxlength="20"
            (keyup.enter)="submitScore()"
          />
          <button (click)="submitScore()" [disabled]="!playerAlias.trim() || submitting" class="submit-btn">
            {{ submitting ? 'Submitting...' : 'Submit Score' }}
          </button>
        </div>

        <div class="success-message" *ngIf="scoreSubmitted">
          <p>✅ Score submitted successfully!</p>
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

    .player-input {
      margin: 1.5rem 0;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .player-input label {
      font-weight: bold;
      color: #333;
    }

    .player-input input {
      padding: 0.75rem;
      border: 2px solid #ddd;
      border-radius: 6px;
      font-size: 1rem;
    }

    .player-input input:focus {
      outline: none;
      border-color: #4a90e2;
    }

    .submit-btn {
      background: #28a745;
      color: white;
    }

    .submit-btn:disabled {
      background: #6c757d;
      cursor: not-allowed;
      transform: none;
    }

    .success-message {
      color: #28a745;
      font-weight: bold;
      margin: 1rem 0;
    }
  `]
})
export class GameOverComponent implements OnInit {
  finalScore = 0;
  isNewHighScore = false;
  playerAlias = '';
  scoreSubmitted = false;
  submitting = false;

  constructor(
    private router: Router,
    private scoreUseCase: ScoreUseCase
  ) {}

  ngOnInit(): void {
    // Get final score from navigation state or game service
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.finalScore = navigation.extras.state['finalScore'] || 0;
    }
  }

  async submitScore(): Promise<void> {
    if (!this.playerAlias.trim() || this.submitting) return;

    this.submitting = true;
    try {
      const scoreDto: ScoreDto = {
        alias: this.playerAlias.trim(),
        points: this.finalScore
      };

      const response = await this.scoreUseCase.registerScore(scoreDto);
      
      if (response.success) {
        this.scoreSubmitted = true;
        console.log('Score submitted successfully:', response.data);
      } else {
        console.error('Failed to submit score:', response.message);
        alert('Failed to submit score. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting score:', error);
      alert('Error submitting score. Please check your connection and try again.');
    } finally {
      this.submitting = false;
    }
  }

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
