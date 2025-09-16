import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-game-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div class="game-layout">
      <div class="game-container">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: [`
    .game-layout {
      width: 100vw;
      height: 100vh;
      overflow: hidden;
      background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
      display: flex;
      justify-content: center;
      align-items: center;
    }
    
    .game-container {
      width: 100%;
      height: 100%;
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  `]
})
export class GameLayoutComponent {}
