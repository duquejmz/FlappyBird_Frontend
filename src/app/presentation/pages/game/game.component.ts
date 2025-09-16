import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-game',
  standalone: true,
  template: `
    <div class="game-container">
      <div class="game-header">
        <div class="score">Score: {{ score }}</div>
        <button (click)="pauseGame()" class="pause-btn">Pause</button>
      </div>
      <canvas #gameCanvas class="game-canvas" width="800" height="600"></canvas>
      <div class="game-instructions">
        <p>Press SPACE or click to jump!</p>
      </div>
    </div>
  `,
  styles: [`
    .game-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      height: 100vh;
      background: #70c5ce;
      padding: 1rem;
    }
    
    .game-header {
      display: flex;
      justify-content: space-between;
      width: 800px;
      margin-bottom: 1rem;
    }
    
    .score {
      font-size: 1.5rem;
      font-weight: bold;
      color: white;
    }
    
    .pause-btn {
      padding: 0.5rem 1rem;
      background: #ff6b35;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    
    .game-canvas {
      border: 2px solid #333;
      background: #87ceeb;
    }
    
    .game-instructions {
      margin-top: 1rem;
      color: white;
      text-align: center;
    }
  `]
})
export class GameComponent {
  score = 0;

  constructor(private router: Router) {}

  pauseGame(): void {
    // TODO: Implement pause functionality
    console.log('Game paused');
  }
}
