import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="settings-container">
      <h1>Settings</h1>
      <div class="settings-panel">
        <div class="setting-item">
          <label>Sound Volume</label>
          <input type="range" min="0" max="100" [(ngModel)]="soundVolume" />
          <span>{{ soundVolume }}%</span>
        </div>
        <div class="setting-item">
          <label>Music Volume</label>
          <input type="range" min="0" max="100" [(ngModel)]="musicVolume" />
          <span>{{ musicVolume }}%</span>
        </div>
        <div class="setting-item">
          <label>Difficulty</label>
          <select [(ngModel)]="difficulty">
            <option value="easy">Easy</option>
            <option value="normal">Normal</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>
      <button (click)="goBack()" class="back-btn">Back to Menu</button>
    </div>
  `,
  styles: [`
    .settings-container {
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
    
    .settings-panel {
      background: rgba(255, 255, 255, 0.9);
      border-radius: 8px;
      padding: 2rem;
      min-width: 400px;
      margin-bottom: 2rem;
    }
    
    .setting-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      padding: 1rem;
      border-bottom: 1px solid #eee;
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
export class SettingsComponent {
  soundVolume = 80;
  musicVolume = 60;
  difficulty = 'normal';

  constructor(private router: Router) {}

  goBack(): void {
    this.router.navigate(['/menu']);
  }
}
