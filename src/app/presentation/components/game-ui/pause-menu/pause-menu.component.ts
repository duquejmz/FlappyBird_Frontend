import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../shared/button/button.component';

@Component({
  selector: 'app-pause-menu',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <div class="pause-overlay">
      <div class="pause-content">
        <h2 class="pause-title">Game Paused</h2>
        
        <div class="pause-actions">
          <app-button variant="primary" (clicked)="onResume()">
            Resume Game
          </app-button>
          <app-button variant="secondary" (clicked)="onRestart()">
            Restart
          </app-button>
          <app-button variant="outline" (clicked)="onMenu()">
            Main Menu
          </app-button>
        </div>
        
        <div class="pause-hint">
          <p>Press SPACE or ESC to resume</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .pause-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }
    
    .pause-content {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      padding: 40px;
      border-radius: 15px;
      text-align: center;
      box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
      animation: fadeIn 0.3s ease-out;
      max-width: 350px;
      width: 90%;
    }
    
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: scale(0.9);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
    
    .pause-title {
      color: white;
      font-size: 32px;
      margin: 0 0 30px 0;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    }
    
    .pause-actions {
      display: flex;
      flex-direction: column;
      gap: 15px;
      margin-bottom: 20px;
    }
    
    .pause-hint {
      color: rgba(255, 255, 255, 0.8);
      font-size: 14px;
      margin: 0;
    }
    
    .pause-hint p {
      margin: 0;
    }
  `]
})
export class PauseMenuComponent {
  @Output() resume = new EventEmitter<void>();
  @Output() restart = new EventEmitter<void>();
  @Output() menu = new EventEmitter<void>();

  onResume(): void {
    this.resume.emit();
  }

  onRestart(): void {
    this.restart.emit();
  }

  onMenu(): void {
    this.menu.emit();
  }
}
