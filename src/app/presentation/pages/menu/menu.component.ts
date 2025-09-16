import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  template: `
    <div class="menu-container">
      <h1>Flappy Bird</h1>
      <div class="menu-buttons">
        <button (click)="startGame()" class="menu-btn">Start Game</button>
        <button (click)="showLeaderboard()" class="menu-btn">Leaderboard</button>
        <button (click)="showSettings()" class="menu-btn">Settings</button>
      </div>
    </div>
  `,
  styles: [`
    .menu-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100vh;
      background: linear-gradient(135deg, #70c5ce 0%, #4a90e2 100%);
    }
    
    h1 {
      font-size: 3rem;
      color: white;
      margin-bottom: 2rem;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
    }
    
    .menu-buttons {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .menu-btn {
      padding: 1rem 2rem;
      font-size: 1.2rem;
      background: #ff6b35;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s ease;
      min-width: 200px;
    }
    
    .menu-btn:hover {
      background: #e55a2b;
      transform: translateY(-2px);
    }
  `]
})
export class MenuComponent {
  constructor(private router: Router) {}

  startGame(): void {
    this.router.navigate(['/game']);
  }

  showLeaderboard(): void {
    this.router.navigate(['/leaderboard']);
  }

  showSettings(): void {
    this.router.navigate(['/settings']);
  }
}
