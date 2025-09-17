import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ElementRef, HostListener, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { Game } from '../../../domain/entities/game.entity';
import { Player } from '../../../domain/entities/player.entity';
import { Pipe } from '../../../domain/entities/pipe.entity';
import { Position } from '../../../domain/value-objects/position.vo';
import { Velocity } from '../../../domain/value-objects/velocity.vo';
import { ScoreService, ScoreRequest } from '../../../infrastructure/services/score.service';
import { ScoreSubmissionModalComponent } from '../../components/score-submission-modal/score-submission-modal.component';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule, HttpClientModule, ScoreSubmissionModalComponent],
  template: `
    <div class="game-container" [class.mobile]="isMobile">
      <!-- Game HUD -->
      <div class="game-hud">
        <div class="score-display">{{ currentScore }}</div>
        <div class="lives-display">
          <span class="lives-label">Lives:</span>
          <div class="lives-hearts">
            <span *ngFor="let life of getLivesArray()" class="heart" [class.empty]="!life">❤️</span>
          </div>
        </div>
        <button class="pause-button" (click)="togglePause()" [class.paused]="isPaused">
          {{ isPaused ? '▶' : '⏸' }}
        </button>
        <div class="best-score">Best: {{ bestScore }}</div>
      </div>

      <!-- Game Canvas -->
      <div class="canvas-container" #canvasContainer>
        <canvas
          #gameCanvas
          class="game-canvas"
          (click)="jump()"
          (touchstart)="jump()">
        </canvas>

        <!-- Get Ready Screen -->
<div class="get-ready-screen" *ngIf="gameState === 'ready'">
          <h2>Get Ready!</h2>
          <div class="ready-bird"></div>
          <div class="tap-instruction">
            <span class="tap-text">TAP</span>
            <div class="tap-hand">👆</div>
            <span class="tap-text">TAP</span>
          </div>
        </div>

        <!-- Game Over Modal -->
<div class="game-over-modal" *ngIf="gameState === 'gameOver'">
          <div class="modal-content">
            <h2 class="game-over-title">Game Over</h2>
            <div class="score-board">
              <div class="score-row">
                <span>SCORE</span>
                <span>{{ currentScore }}</span>
              </div>
              <div class="score-row best" *ngIf="isNewBest">
                <span>BEST</span>
                <span>{{ bestScore }}</span>
                <div class="new-badge">NEW</div>
              </div>
              <div class="score-row" *ngIf="!isNewBest">
                <span>BEST</span>
                <span>{{ bestScore }}</span>
              </div>
            </div>
            <div class="modal-buttons">
              <button class="retry-button" (click)="restartGame()">
                <div class="retry-icon">↻</div>
              </button>
              <button class="menu-button" (click)="goToMenu()">
                <div class="menu-icon">🏠</div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Score Submission Modal -->
      <app-score-submission-modal
        *ngIf="showScoreModal"
        [score]="currentScore"
        [isSubmitting]="isSubmittingScore"
        (submit)="onScoreSubmit($event)"
        (skip)="onScoreSkip()"
        (close)="onScoreModalClose()">
      </app-score-submission-modal>
    </div>
  `,
  styles: [`
    .game-container {
      position: relative;
      width: 100%;
      height: 100vh;
      background: #70C5CE;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    /* Game HUD */
.game-hud {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 20px;
      background: rgba(0,0,0,0.1);
    }

    .score-display {
  font-family: 'Arial Black', Arial, sans-serif;
      font-size: 24px;
      font-weight: 900;
      color: white;
      text-shadow: 2px 2px 0px #333;
    }

    .lives-display {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .lives-label {
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 16px;
      font-weight: 900;
      color: white;
      text-shadow: 2px 2px 0px #333;
    }

    .lives-hearts {
      display: flex;
      gap: 4px;
    }

    .heart {
      font-size: 20px;
      transition: all 0.3s ease;
    }

    .heart.empty {
      opacity: 0.3;
      filter: grayscale(100%);
    }

    .pause-button {
  width: 50px;
      height: 50px;
      background: rgba(255,255,255,0.9);
      border: 3px solid #333;
      border-radius: 8px;
      font-size: 20px;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: all 0.1s ease;
    }

    .pause-button:hover {
  background: white;
      transform: scale(1.05);
    }

    .pause-button:active {
  transform: scale(0.95);
    }

    .pause-button.paused {
  background: #4CAF50;
      color: white;
    }

    .best-score {
  font-family: 'Arial Black', Arial, sans-serif;
      font-size: 16px;
      font-weight: 900;
      color: white;
      text-shadow: 2px 2px 0px #333;
    }

    /* Canvas Container */
.canvas-container {
      position: relative;
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: flex-start; /* Changed from center to flex-start */
      width: 100%;
      height: 100%;
    }

    .game-canvas {
  background: linear-gradient(to bottom, #70C5CE 0%, #88D8A3 85%, #FAD5A5 100%);
      border: none;
      display: block;
      width: 100%;
      height: 100%;
    }

    /* Get Ready Screen */
.get-ready-screen {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      text-align: center;
      z-index: 200;
    }

    .get-ready-screen h2 {
  font-family: 'Arial Black', Arial, sans-serif;
      font-size: 32px;
      font-weight: 900;
      color: white;
      text-shadow: 3px 3px 0px #D35400;
      margin: 0 0 30px 0;
    }

    .ready-bird {
  width: 48px;
      height: 36px;
      background: #FFD93D;
      border: 2px solid #333;
      border-radius: 50% 40% 50% 40%;
      margin: 0 auto 30px;
      position: relative;
      animation: readyFloat 1s ease-in-out infinite;
    }

    .ready-bird::before {
  content: '';
      position: absolute;
      top: 8px;
      right: 8px;
      width: 8px;
      height: 8px;
      background: #333;
      border-radius: 50%;
    }

    .ready-bird::after {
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

    @keyframes readyFloat {
  0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }

    .tap-instruction {
  display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
    }

    .tap-text {
  font-family: 'Arial Black', Arial, sans-serif;
      font-size: 18px;
      font-weight: 900;
      color: #FF6B35;
      text-shadow: 2px 2px 0px white;
    }

    .tap-hand {
  font-size: 24px;
      animation: tapPulse 1s ease-in-out infinite;
    }

    @keyframes tapPulse {
  0%, 100% { transform: scale(1); }
      50% { transform: scale(1.2); }
    }

    /* Game Over Modal */
.game-over-modal {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.7);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 300;
    }

    .modal-content {
  background: #FAD5A5;
      border: 4px solid #333;
      border-radius: 12px;
      padding: 30px;
      text-align: center;
      min-width: 280px;
      box-shadow: 0 8px 0 #999;
    }

    .game-over-title {
  font-family: 'Arial Black', Arial, sans-serif;
      font-size: 28px;
      font-weight: 900;
      color: #D35400;
      text-shadow: 2px 2px 0px white;
      margin: 0 0 25px 0;
    }

    .score-board {
  background: white;
      border: 3px solid #333;
      border-radius: 8px;
      padding: 20px;
      margin-bottom: 25px;
    }

    .score-row {
  display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 16px;
      font-weight: 900;
      color: #333;
      margin-bottom: 10px;
      position: relative;
    }

    .score-row:last-child {
  margin-bottom: 0;
    }

    .score-row.best {
  color: #FF6B35;
    }

    .new-badge {
  position: absolute;
      right: -15px;
      top: -5px;
      background: #FF6B35;
      color: white;
      font-size: 10px;
      padding: 2px 6px;
      border-radius: 4px;
      border: 1px solid #333;
    }

    .modal-buttons {
  display: flex;
      justify-content: center;
      gap: 20px;
    }

    .retry-button, .menu-button {
  width: 60px;
      height: 60px;
      border: 3px solid #333;
      border-radius: 8px;
      background: white;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: all 0.1s ease;
      box-shadow: 0 4px 0 #999;
    }

    .retry-button:hover, .menu-button:hover {
  transform: translateY(-2px);
      box-shadow: 0 6px 0 #999;
    }

    .retry-button:active, .menu-button:active {
  transform: translateY(2px);
      box-shadow: 0 2px 0 #999;
    }

    .retry-icon, .menu-icon {
  font-size: 24px;
    }

    .retry-icon {
  color: #4CAF50;
    }

    /* Mobile Responsive */
.game-container.mobile .game-hud {
      padding: 20px;
    }

    .game-container.mobile .score-display {
  font-size: 28px;
    }

    .game-container.mobile .pause-button {
  width: 60px;
      height: 60px;
      font-size: 24px;
    }

    .game-container.mobile .best-score {
  font-size: 18px;
    }

    @media (max-width: 768px) {
  .game-hud {
        padding: 15px;
      }

      .score-display {
  font-size: 20px;
      }

      .pause-button {
  width: 45px;
        height: 45px;
        font-size: 18px;
      }

      .best-score {
  font-size: 14px;
      }

      .modal-content {
  margin: 20px;
        min-width: 250px;
      }
    }

    @media (max-width: 480px) {
  .game-hud {
        padding: 10px;
      }

      .score-display {
  font-size: 18px;
      }

      .pause-button {
  width: 40px;
        height: 40px;
        font-size: 16px;
      }

      .best-score {
  font-size: 12px;
      }
    }
  `]
})
export class GameComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('gameCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('canvasContainer') canvasContainer!: ElementRef<HTMLDivElement>;

  // Game state
  game!: Game;
  gameState: 'ready' | 'playing' | 'paused' | 'gameOver' = 'ready';
  currentScore = 0;
  bestScore = 0;
  isNewBest = false;
  isPaused = false;
  isMobile = false;
  canvasWidth = 400;
  canvasHeight = 600;

  // Score submission
  showScoreModal = false;
  isSubmittingScore = false;
  gameStartTime: Date = new Date();

  // Collision tracking
  private hasTakenDamageThisFrame = false;

  // Game loop
  private animationId: number = 0;
  private lastTime = 0;
  private ctx!: CanvasRenderingContext2D;

  // Game mechanics
private pipeSpawnTimer = 0;
  private pipeSpawnInterval = 120; // frames (~2s at 60fps) - increased distance
  private gameSpeed = 2;

  // Background
private backgroundX = 0;
  private groundX = 0;

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef,
    private scoreService: ScoreService
  ) {
    this.detectMobile();
    this.initializeGame();
  }

  ngOnInit(): void {
    this.initializeCanvas();
    this.loadBestScore();
  }

  ngAfterViewInit(): void {
    // Use setTimeout to avoid ExpressionChangedAfterItHasBeenCheckedError
    setTimeout(() => {
      // Update canvas size first
      this.updateCanvasSize();
      this.setupCanvas();
      // Start rendering after view is initialized
      this.startGameLoop();
    }, 0);
  }

  ngOnDestroy(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }

  @HostListener('window:resize')
  onResize(): void {
    setTimeout(() => {
      this.updateCanvasSize();
      if (this.canvasRef?.nativeElement) {
        this.canvasRef.nativeElement.width = this.canvasWidth;
        this.canvasRef.nativeElement.height = this.canvasHeight;
      }
    }, 0);
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (event.code === 'Space') {
      event.preventDefault();
      this.jump();
    }
  }

  private detectMobile(): void {
    this.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }

  private setupCanvas(): void {
    if (!this.canvasRef?.nativeElement) {
      console.error('Canvas not available');
      return;
    }

const canvas = this.canvasRef.nativeElement;
    const context = canvas.getContext('2d');

    if (!context) {
  console.error('Could not get 2D context from canvas');
      return;
    }

    this.ctx = context;
    this.ctx.imageSmoothingEnabled = false; // Pixel art style

    // Set canvas size directly
    canvas.width = this.canvasWidth;
    canvas.height = this.canvasHeight;
  }

  private initializeCanvas(): void {
    this.updateCanvasSize();
  }

  private updateCanvasSize(): void {
    // Use full viewport dimensions for mobile, container for desktop
    if (this.isMobile) {
      // For mobile, use full viewport height minus UI elements
      this.canvasWidth = window.innerWidth;
      this.canvasHeight = window.innerHeight - 100; // Subtract space for UI
    } else {
      // For desktop, use container but maximize height
      if (!this.canvasContainer) return;

      const container = this.canvasContainer.nativeElement;
      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;

      // Use full container dimensions
      this.canvasWidth = containerWidth;
      this.canvasHeight = containerHeight;
    }
  }

  private loadBestScore(): void {
    const saved = localStorage.getItem('ofibird_best_score');
    this.bestScore = saved ? parseInt(saved) : 0;
  }

  private saveBestScore(): void {
    localStorage.setItem('ofibird_best_score', this.bestScore.toString());
  }

  jump(): void {
    if (this.gameState === 'ready') {
      this.startGame();
    } else if (this.gameState === 'playing') {
      this.game.player.jump(-8); // Adjust jump strength
    }
    // Don't allow jumping when game is over
  }

  private startGame(): void {
    this.gameState = 'playing';
    this.currentScore = 0;
    this.isNewBest = false;
    this.gameStartTime = new Date(); // Record game start time
    this.game.start();
    // Keep current position but reset velocity
    this.game.player.velocity = new Velocity(0, -8); // Initial jump
    this.pipeSpawnTimer = 0;
    this.backgroundX = 0;
    this.groundX = 0;
  }

  togglePause(): void {
    if (this.gameState === 'playing') {
      this.gameState = 'paused';
      this.isPaused = true;
    } else if (this.gameState === 'paused') {
      this.gameState = 'playing';
      this.isPaused = false;
    }
  }

  private gameOver(): void {
    this.gameState = 'gameOver';
    this.game.end();
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    if (this.currentScore > this.bestScore) {
      this.bestScore = this.currentScore;
      this.isNewBest = true;
      this.saveBestScore();
    }

    // Show score submission modal after a short delay
    setTimeout(() => {
      this.showScoreModal = true;
      this.cdr.detectChanges();
    }, 1000);
  }

  restartGame(): void {
    // Stop current game loop
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = 0;
    }

    // Reset game state
    this.gameState = 'ready';
    this.currentScore = 0;
    this.isNewBest = false;
    this.isPaused = false;
    this.showScoreModal = false;
    this.isSubmittingScore = false;
    this.hasTakenDamageThisFrame = false;

    // Reset game entities
    this.initializeGame();

    // Reset player lives
    this.game.player.resetLives();

    // Reset timers and counters
    this.pipeSpawnTimer = 0;
    this.backgroundX = 0;
    this.groundX = 0;

    // Force view update
    this.cdr.detectChanges();

    // Start new game loop with small delay to ensure proper reset
    setTimeout(() => {
      this.startGameLoop();
    }, 100);
  }

  goToMenu(): void {
    this.router.navigate(['/']);
  }

  getLivesArray(): boolean[] {
    const lives = this.game?.player?.lives || 0;
    const maxLives = this.game?.player?.maxLives || 3;
    const livesArray: boolean[] = [];

    for (let i = 0; i < maxLives; i++) {
      livesArray.push(i < lives);
    }

    return livesArray;
  }

  onScoreSubmit(event: { alias: string; score: number }): void {
    this.isSubmittingScore = true;

    const scoreData: ScoreRequest = {
      alias: event.alias,
      points: event.score,
      startedAt: this.gameStartTime.toISOString(),
      endedAt: new Date().toISOString()
    };

    this.scoreService.submitScore(scoreData).subscribe({
      next: (response: any) => {
        console.log('Score submitted successfully:', response);
        this.showScoreModal = false;
        this.isSubmittingScore = false;
        this.cdr.detectChanges();
      },
      error: (error: any) => {
        console.error('Error submitting score:', error);
        this.showScoreModal = false;
        this.isSubmittingScore = false;
        this.cdr.detectChanges();
        // You could show an error message here
      }
    });
  }

  onScoreSkip(): void {
    this.showScoreModal = false;
    this.cdr.detectChanges();
  }

  onScoreModalClose(): void {
    this.showScoreModal = false;
    this.cdr.detectChanges();
  }

  private handlePlayerDamage(): boolean {
    // Prevent multiple damage calls in the same frame
    if (this.hasTakenDamageThisFrame) {
      return false;
    }

    this.hasTakenDamageThisFrame = true;
    const playerDied = this.game.player.takeDamage();

    if (playerDied) {
      this.gameOver();
      return true;
    }

    return false;
  }

  private initializeGame(): void {
    // Create new game instance
    this.game = new Game();

    // Reset player position
    this.game.player.position = new Position(this.canvasWidth * 0.25, this.canvasHeight / 2);

    // Clear all pipes
    this.game.pipes = [];

    // Reset player state
    this.game.player.velocity = new Velocity(0, 0);
    this.game.player.rotation = 0;

    // Reset score
    this.game.score = 0;
  }

  private startGameLoop(): void {
    this.lastTime = performance.now();
    this.gameLoop();
  }

  private gameLoop = (): void => {
    if (this.gameState === 'gameOver') return;

    const currentTime = performance.now();
    const deltaTime = Math.min((currentTime - this.lastTime) / 16.67, 2); // Cap at 2 for stability
    this.lastTime = currentTime;

    if (this.gameState === 'playing') {
      this.updateGame(deltaTime);
    } else if (this.gameState === 'ready') {
      this.updateReadyState(deltaTime);
    } else if (this.gameState === 'paused') {
      // Don't update game state when paused, just render
    }

    this.renderGame();
    this.animationId = requestAnimationFrame(this.gameLoop);
  }

  private updateGame(deltaTime: number): void {
    // Don't update if game is over
    if (this.gameState === 'gameOver') return;

    // Reset damage flag for this frame
    this.hasTakenDamageThisFrame = false;

    // Update player physics
    this.game.player.applyGravity(0.5);
    this.game.player.updatePosition(deltaTime);
    this.game.player.updateRotation();

    // Check ground collision
    if (this.game.player.position.y + this.game.player.dimensions.height >= this.canvasHeight - 50) {
      const playerDied = this.handlePlayerDamage();
      if (playerDied) {
        return;
      }
      // Player took damage but is still alive - reset position
      this.game.player.position = new Position(
        this.game.player.position.x,
        this.canvasHeight - 50 - this.game.player.dimensions.height
      );
      this.game.player.velocity = new Velocity(this.game.player.velocity.x, 0);
    }

    // Check ceiling collision
    if (this.game.player.position.y <= 0) {
      const playerDied = this.handlePlayerDamage();
      if (playerDied) {
        return;
      }
      // Player took damage but is still alive - reset position
      this.game.player.position = new Position(this.game.player.position.x, 0);
      this.game.player.velocity = new Velocity(this.game.player.velocity.x, 0);
    }

    // Update pipes
    this.updatePipes(deltaTime);

    // Spawn new pipes
    this.spawnPipes();

    // Update background
    this.updateBackground(deltaTime);

    // Update score from game entity
    this.currentScore = this.game.score;
  }

  private updatePipes(deltaTime: number): void {
    // Don't update if game is over
    if (this.gameState === 'gameOver') return;

    for (let i = this.game.pipes.length - 1; i >= 0; i--) {
      const pipe = this.game.pipes[i];

      // Update pipe position
      pipe.update(deltaTime);

      // Check collision
      if (this.checkCollision(this.game.player, pipe)) {
        const playerDied = this.handlePlayerDamage();
        if (playerDied) {
          return;
        }
        // Player took damage but is still alive - continue game
      }

      // Check if pipe passed for scoring
      if (!pipe.isPassed() && pipe.position.x + pipe.dimensions.width < this.game.player.position.x) {
        pipe.markAsPassed();
        this.game.incrementScore();

        // Check for extra life every 10 points
        if (this.game.score > 0 && this.game.score % 10 === 0) {
          this.game.player.heal(1);
        }
      }

      // Remove off-screen pipes
      if (pipe.position.x + pipe.dimensions.width < -50) {
        this.game.pipes.splice(i, 1);
      }
    }
  }

  private spawnPipes(): void {
    this.pipeSpawnTimer++;
    if (this.pipeSpawnTimer >= this.pipeSpawnInterval) {
      const newPipe = Pipe.createRandomPipe(this.canvasWidth, this.canvasHeight, 80, this.canvasHeight - 200);
      this.game.pipes.push(newPipe);
      this.pipeSpawnTimer = 0;
    }
  }

  private updateBackground(deltaTime: number): void {
    this.backgroundX -= this.gameSpeed * deltaTime * 0.5;
    this.groundX -= this.gameSpeed * deltaTime;

    if (this.backgroundX <= -this.canvasWidth) {
      this.backgroundX = 0;
    }
    if (this.groundX <= -this.canvasWidth) {
      this.groundX = 0;
    }
  }

  private checkCollision(player: Player, pipe: Pipe): boolean {
    const playerBounds = player.getBounds();
    const topPipe = pipe.getTopPipeBounds();
    const bottomPipe = pipe.getBottomPipeBounds();

    return this.rectangleCollision(playerBounds, topPipe) ||
           this.rectangleCollision(playerBounds, bottomPipe);
  }

  private rectangleCollision(rect1: any, rect2: any): boolean {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
  }

  private renderGame(): void {
    if (!this.ctx) return;

    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);

    // Draw background
    this.drawBackground();

    // Draw pipes (only in playing state)
    if (this.gameState === 'playing') {
      this.drawPipes();
    }

    // Draw ground
    this.drawGround();

    // Draw player (always visible)
    this.drawPlayer();
  }

  private drawBackground(): void {
    // Sky gradient
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvasHeight);
    gradient.addColorStop(0, '#70c5ce');
    gradient.addColorStop(1, '#dee4fd');
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);

    // Simple clouds
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    for (let i = 0; i < 3; i++) {
      const x = (this.backgroundX + i * 200) % (this.canvasWidth + 100);
      this.drawCloud(x, 50 + i * 30);
    }
  }

  private drawCloud(x: number, y: number): void {
    this.ctx.beginPath();
    this.ctx.arc(x, y, 20, 0, Math.PI * 2);
    this.ctx.arc(x + 20, y, 25, 0, Math.PI * 2);
    this.ctx.arc(x + 40, y, 20, 0, Math.PI * 2);
    this.ctx.fill();
  }

  private drawPipes(): void {
    this.ctx.fillStyle = '#71c54d';
    this.ctx.strokeStyle = '#5ba23b';
    this.ctx.lineWidth = 3;

    this.game.pipes.forEach(pipe => {
      const topPipe = pipe.getTopPipeBounds();
      const bottomPipe = pipe.getBottomPipeBounds();

      // Draw top pipe
      this.ctx.fillRect(topPipe.x, topPipe.y, topPipe.width, topPipe.height);
      this.ctx.strokeRect(topPipe.x, topPipe.y, topPipe.width, topPipe.height);

      // Draw bottom pipe
      this.ctx.fillRect(bottomPipe.x, bottomPipe.y, bottomPipe.width, bottomPipe.height);
      this.ctx.strokeRect(bottomPipe.x, bottomPipe.y, bottomPipe.width, bottomPipe.height);

      // Draw pipe caps
      this.ctx.fillRect(topPipe.x - 5, topPipe.height - 30, topPipe.width + 10, 30);
      this.ctx.strokeRect(topPipe.x - 5, topPipe.height - 30, topPipe.width + 10, 30);

      this.ctx.fillRect(bottomPipe.x - 5, bottomPipe.y, bottomPipe.width + 10, 30);
      this.ctx.strokeRect(bottomPipe.x - 5, bottomPipe.y, bottomPipe.width + 10, 30);
    });
  }

  private drawGround(): void {
    const groundHeight = 50;
    const groundY = this.canvasHeight - groundHeight;

    // Ground
    this.ctx.fillStyle = '#ded895';
    this.ctx.fillRect(0, groundY, this.canvasWidth, groundHeight);

    // Ground pattern
    this.ctx.fillStyle = '#c2c54a';
    for (let x = this.groundX; x < this.canvasWidth + 20; x += 20) {
      this.ctx.fillRect(x, groundY, 2, groundHeight);
    }
  }

  private drawPlayer(): void {
    const player = this.game.player;
    const x = player.position.x;
    const y = player.position.y;
    const width = player.dimensions.width;
    const height = player.dimensions.height;
    const isInvulnerable = player.isInvulnerable();

    this.ctx.save();
    this.ctx.translate(x + width/2, y + height/2);
    this.ctx.rotate(player.rotation * Math.PI / 180);

    // Invulnerability effect
    if (isInvulnerable) {
      const time = Date.now();
      const alpha = 0.5 + 0.5 * Math.sin(time * 0.01); // Blinking effect
      this.ctx.globalAlpha = alpha;
    }

    // Bird body
    this.ctx.fillStyle = '#ffd700';
    this.ctx.fillRect(-width/2, -height/2, width, height);

    // Bird outline
    this.ctx.strokeStyle = '#ff8c00';
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(-width/2, -height/2, width, height);

// Eye
    this.ctx.fillStyle = 'white';
    this.ctx.fillRect(-width/2 + 20, -height/2 + 5, 8, 8);
    this.ctx.fillStyle = 'black';
    this.ctx.fillRect(-width/2 + 22, -height/2 + 7, 4, 4);

    // Beak
    this.ctx.fillStyle = '#ff8c00';
    this.ctx.fillRect(width/2 - 5, -2, 10, 4);

    this.ctx.restore();
  }

  private updateReadyState(deltaTime: number): void {
    // Simple idle animation - gentle floating motion
    const time = performance.now() * 0.003;
    const baseY = this.canvasHeight / 2;
    const floatOffset = Math.sin(time) * 10;
    this.game.player.position = new Position(
      this.canvasWidth * 0.25,
      baseY + floatOffset
    );

    // Reset player velocity and state for ready mode
    this.game.player.velocity.y = 0;
    this.game.player.velocity.x = 0;
    this.game.player.rotation = 0;

    // Update background for visual continuity
    this.updateBackground(deltaTime);
  }
}
