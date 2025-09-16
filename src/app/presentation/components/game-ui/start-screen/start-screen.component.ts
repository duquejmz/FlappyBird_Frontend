import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-start-screen',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="start-screen">
      <!-- Background layers with parallax -->
      <div class="background-layer city"></div>
      <div class="background-layer ground"></div>
      <div class="background-layer clouds"></div>
      
      <div class="start-content">
        <!-- Flappy Bird Title -->
        <div class="title-container">
          <h1 class="game-title">FlappyBird</h1>
        </div>
        
        <!-- Animated Bird -->
        <div class="bird-container">
          <div class="bird" [class.flapping]="isFlapping"></div>
        </div>
        
        <!-- Rate Button (like original) -->
        <div class="rate-container">
          <button class="rate-button">RATE</button>
        </div>
        
        <!-- Action Buttons -->
        <div class="action-buttons">
          <button class="play-button" (click)="onStart()">
            <div class="play-icon">▶</div>
          </button>
          <button class="leaderboard-button" (click)="onLeaderboard()">
            <div class="trophy-icon">🏆</div>
          </button>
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
      height: 100vh;
      background: #70C5CE;
      overflow: hidden;
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }
    
    /* Background Layers */
    .background-layer {
      position: absolute;
      width: 100%;
      height: 100%;
    }
    
    .background-layer.city {
      bottom: 0;
      background: linear-gradient(to bottom, 
        #70C5CE 0%, 
        #70C5CE 70%, 
        #88D8A3 70%, 
        #88D8A3 85%, 
        #FAD5A5 85%, 
        #FAD5A5 100%);
    }
    
    .background-layer.city::after {
      content: '';
      position: absolute;
      bottom: 85px;
      left: 0;
      width: 100%;
      height: 60px;
      background-image: 
        repeating-linear-gradient(90deg, 
          #5FB3D4 0px, #5FB3D4 40px, 
          #4A9BC1 40px, #4A9BC1 45px,
          #5FB3D4 45px, #5FB3D4 85px,
          #4A9BC1 85px, #4A9BC1 90px);
    }
    
    .background-layer.ground {
      bottom: 0;
      height: 85px;
      background: #DED895;
      border-top: 3px solid #8BC34A;
    }
    
    .background-layer.clouds {
      background-image: 
        radial-gradient(ellipse 60px 30px at 20% 80%, white 40%, transparent 50%),
        radial-gradient(ellipse 80px 40px at 80% 75%, white 40%, transparent 50%),
        radial-gradient(ellipse 100px 50px at 50% 85%, white 40%, transparent 50%);
      animation: cloudMove 20s linear infinite;
    }
    
    @keyframes cloudMove {
      0% { transform: translateX(-100px); }
      100% { transform: translateX(100px); }
    }
    
    .start-content {
      position: relative;
      z-index: 10;
      text-align: center;
      width: 100%;
      max-width: 400px;
      padding: 20px;
    }
    
    /* Title Styling */
    .title-container {
      margin-bottom: 40px;
    }
    
    .game-title {
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: clamp(32px, 8vw, 48px);
      font-weight: 900;
      color: white;
      text-shadow: 
        3px 3px 0px #D35400,
        6px 6px 0px rgba(0,0,0,0.2);
      margin: 0;
      letter-spacing: -2px;
      transform: perspective(500px) rotateX(15deg);
    }
    
    /* Bird Animation */
    .bird-container {
      margin: 30px 0;
      height: 80px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    
    .bird {
      width: 48px;
      height: 36px;
      background: #FFD93D;
      border: 2px solid #333;
      border-radius: 50% 40% 50% 40%;
      position: relative;
      animation: float 1.5s ease-in-out infinite;
    }
    
    .bird::before {
      content: '';
      position: absolute;
      top: 8px;
      right: 8px;
      width: 8px;
      height: 8px;
      background: #333;
      border-radius: 50%;
    }
    
    .bird::after {
      content: '';
      position: absolute;
      top: 15px;
      right: -8px;
      width: 0;
      height: 0;
      border-left: 12px solid #FF6B35;
      border-top: 6px solid transparent;
      border-bottom: 6px solid transparent;
    }
    
    .bird.flapping {
      animation: flap 0.3s ease-in-out infinite;
    }
    
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-8px); }
    }
    
    @keyframes flap {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-12px) rotate(-5deg); }
    }
    
    /* Rate Button */
    .rate-container {
      margin: 30px 0;
    }
    
    .rate-button {
      background: #FFA500;
      border: 3px solid #333;
      border-radius: 8px;
      padding: 8px 20px;
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 14px;
      font-weight: 900;
      color: white;
      text-shadow: 1px 1px 0px #333;
      cursor: pointer;
      transition: all 0.1s ease;
    }
    
    .rate-button:hover {
      transform: scale(1.05);
      background: #FF8C00;
    }
    
    .rate-button:active {
      transform: scale(0.95);
    }
    
    /* Action Buttons */
    .action-buttons {
      display: flex;
      justify-content: center;
      gap: 40px;
      margin-top: 40px;
    }
    
    .play-button, .leaderboard-button {
      width: 80px;
      height: 80px;
      border: 3px solid #333;
      border-radius: 12px;
      background: white;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: all 0.1s ease;
      box-shadow: 0 4px 0 #999;
    }
    
    .play-button:hover, .leaderboard-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 0 #999;
    }
    
    .play-button:active, .leaderboard-button:active {
      transform: translateY(2px);
      box-shadow: 0 2px 0 #999;
    }
    
    .play-icon {
      font-size: 32px;
      color: #4CAF50;
      margin-left: 4px;
    }
    
    .trophy-icon {
      font-size: 32px;
    }
    
    /* Responsive Design */
    @media (max-width: 768px) {
      .start-content {
        padding: 10px;
      }
      
      .action-buttons {
        gap: 30px;
      }
      
      .play-button, .leaderboard-button {
        width: 70px;
        height: 70px;
      }
      
      .play-icon, .trophy-icon {
        font-size: 28px;
      }
    }
    
    @media (max-width: 480px) {
      .action-buttons {
        gap: 20px;
      }
      
      .play-button, .leaderboard-button {
        width: 60px;
        height: 60px;
      }
      
      .play-icon, .trophy-icon {
        font-size: 24px;
      }
    }
  `]
})
export class StartScreenComponent {
  @Input() highScore: number = 0;
  @Output() start = new EventEmitter<void>();
  @Output() leaderboard = new EventEmitter<void>();

  isFlapping = false;

  constructor(private router: Router) {
    // Animate bird flapping periodically
    setInterval(() => {
      this.isFlapping = true;
      setTimeout(() => {
        this.isFlapping = false;
      }, 300);
    }, 2000);
  }

  onStart(): void {
    this.router.navigate(['/game']);
  }

  onLeaderboard(): void {
    this.router.navigate(['/leaderboard']);
  }
}
