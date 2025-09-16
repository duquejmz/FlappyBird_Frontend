import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="leaderboard-container">
      <h1>Leaderboard</h1>
      <div class="scores-list">
        <div class="score-item" *ngFor="let score of scores; let i = index">
          <span class="rank">{{ i + 1 }}</span>
          <span class="name">{{ score.name }}</span>
          <span class="points">{{ score.points }}</span>
        </div>
      </div>
      <button (click)="goBack()" class="back-btn">Back to Menu</button>
    </div>
  `,
  styles: [`
    .leaderboard-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      height: 100vh;
      background: linear-gradient(135deg, #70c5ce 0%, #4a90e2 100%);
      padding: 2rem;
    }
    
    h1 {
      color: white;
      font-size: 2.5rem;
      margin-bottom: 2rem;
    }
    
    .scores-list {
      background: rgba(255, 255, 255, 0.9);
      border-radius: 8px;
      padding: 1rem;
      min-width: 400px;
      margin-bottom: 2rem;
    }
    
    .score-item {
      display: flex;
      justify-content: space-between;
      padding: 0.5rem;
      border-bottom: 1px solid #eee;
    }
    
    .rank {
      font-weight: bold;
      color: #ff6b35;
    }
    
    .back-btn {
      padding: 1rem 2rem;
      background: #ff6b35;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1.1rem;
    }
  `]
})
export class LeaderboardComponent {
  scores = [
    { name: 'Player 1', points: 100 },
    { name: 'Player 2', points: 85 },
    { name: 'Player 3', points: 70 }
  ];

  constructor(private router: Router) {}

  goBack(): void {
    this.router.navigate(['/menu']);
  }
}
