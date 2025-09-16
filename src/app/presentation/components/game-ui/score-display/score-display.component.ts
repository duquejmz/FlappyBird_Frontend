import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-score-display',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="score-container">
      <div class="current-score">
        <span class="score-label">Score</span>
        <span class="score-value">{{ currentScore }}</span>
      </div>
      <div class="high-score" *ngIf="showHighScore">
        <span class="score-label">Best</span>
        <span class="score-value">{{ highScore }}</span>
      </div>
    </div>
  `,
  styles: [`
    .score-container {
      display: flex;
      gap: 20px;
      align-items: center;
      justify-content: center;
      padding: 10px;
      background: rgba(0, 0, 0, 0.3);
      border-radius: 10px;
      backdrop-filter: blur(5px);
    }
    
    .current-score, .high-score {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }
    
    .score-label {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.8);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .score-value {
      font-size: 24px;
      font-weight: bold;
      color: white;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    }
    
    .high-score .score-value {
      color: #FFD700;
    }
  `]
})
export class ScoreDisplayComponent {
  @Input() currentScore: number = 0;
  @Input() highScore: number = 0;
  @Input() showHighScore: boolean = true;
}
