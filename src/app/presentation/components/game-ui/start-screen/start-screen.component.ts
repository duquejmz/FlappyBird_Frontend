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
      <div class="background-layer ground"></div>
      <div class="background-layer clouds">
        <div class="cloud-1"></div>
        <div class="cloud-2"></div>
        <div class="cloud-3"></div>
        <div class="cloud-4"></div>
        <div class="cloud-5"></div>
      </div>

      <div class="start-content">
        <!-- Ofi Bird Title -->
        <div class="title-container">
          <h1 class="game-title">OfiBird</h1>
        </div>

        <!-- Animated Bird -->
        <div class="bird-container">
          <div class="bird" [class.flapping]="isFlapping"></div>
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
      background: linear-gradient(to bottom, #70c5ce 0%, #70c5ce 70%, #dee4fd 70%, #dee4fd 100%);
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
      pointer-events: none;
    }

    .background-layer.clouds {
      top: 0;
      height: 100%;
      z-index: 1;
    }

    .background-layer.clouds::before {
      content: '';
      position: absolute;
      top: 20%;
      left: 20%;
      width: 80px;
      height: 40px;
      background: rgba(255, 255, 255, 0.8);
      border-radius: 50px;
      animation: cloudMove 20s linear infinite;
    }

    .background-layer.clouds::after {
      content: '';
      position: absolute;
      top: 25%;
      right: 20%;
      width: 100px;
      height: 50px;
      background: rgba(255, 255, 255, 0.6);
      border-radius: 50px;
      animation: cloudMove 25s linear infinite reverse;
    }

    .cloud-1 {
      position: absolute;
      top: 15%;
      left: 50%;
      width: 80px;
      height: 40px;
      background: rgba(255, 255, 255, 0.7);
      border-radius: 50px;
      animation: cloudMove 30s linear infinite;
    }

    .cloud-2 {
      position: absolute;
      top: 35%;
      left: 10%;
      width: 60px;
      height: 30px;
      background: rgba(255, 255, 255, 0.5);
      border-radius: 50px;
      animation: cloudMove 35s linear infinite reverse;
    }

    .cloud-3 {
      position: absolute;
      top: 40%;
      right: 10%;
      width: 90px;
      height: 45px;
      background: rgba(255, 255, 255, 0.6);
      border-radius: 50px;
      animation: cloudMove 28s linear infinite;
    }

    .cloud-4 {
      position: absolute;
      top: 10%;
      left: 70%;
      width: 70px;
      height: 35px;
      background: rgba(255, 255, 255, 0.5);
      border-radius: 50px;
      animation: cloudMove 32s linear infinite reverse;
    }

    .cloud-5 {
      position: absolute;
      top: 45%;
      left: 30%;
      width: 85px;
      height: 42px;
      background: rgba(255, 255, 255, 0.7);
      border-radius: 50px;
      animation: cloudMove 26s linear infinite;
    }

    .background-layer.ground {
      bottom: 0;
      height: 50px;
      background: #ded895;
      border-top: 2px solid #c2c54a;
      z-index: 2;
    }

    .background-layer.ground::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: repeating-linear-gradient(
        90deg,
        transparent 0px,
        transparent 18px,
        #c2c54a 18px,
        #c2c54a 20px
      );
      animation: groundMove 2s linear infinite;
    }

    @keyframes cloudMove {
      0% { transform: translateX(-150px); }
      100% { transform: translateX(calc(100vw + 150px)); }
    }

    @keyframes groundMove {
      0% { transform: translateX(0px); }
      100% { transform: translateX(20px); }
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
