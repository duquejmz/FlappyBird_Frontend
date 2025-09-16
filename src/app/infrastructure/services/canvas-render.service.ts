import { Injectable } from '@angular/core';
import { Game, Player, Pipe } from '../../domain/entities';

@Injectable({
  providedIn: 'root'
})
export class CanvasRenderService {
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;

  initialize(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not get 2D context from canvas');
    }
    this.ctx = context;
  }

  clear(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  renderBackground(): void {
    // Gradient background
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
    gradient.addColorStop(0, '#87CEEB');
    gradient.addColorStop(1, '#98FB98');
    
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  renderPlayer(player: Player): void {
    this.ctx.fillStyle = '#FFD700';
    this.ctx.fillRect(
      player.position.x,
      player.position.y,
      player.dimensions.width,
      player.dimensions.height
    );

    // Add simple bird details
    this.ctx.fillStyle = '#FF6347';
    this.ctx.fillRect(
      player.position.x + player.dimensions.width - 5,
      player.position.y + 5,
      8,
      5
    );
  }

  renderPipe(pipe: Pipe): void {
    this.ctx.fillStyle = '#228B22';
    
    // Top pipe
    const topBounds = pipe.getTopPipeBounds();
    this.ctx.fillRect(topBounds.x, topBounds.y, topBounds.width, topBounds.height);
    
    // Bottom pipe
    const bottomBounds = pipe.getBottomPipeBounds();
    this.ctx.fillRect(bottomBounds.x, bottomBounds.y, bottomBounds.width, bottomBounds.height);
    
    // Pipe caps
    this.ctx.fillStyle = '#32CD32';
    this.ctx.fillRect(topBounds.x - 5, topBounds.height - 20, topBounds.width + 10, 20);
    this.ctx.fillRect(bottomBounds.x - 5, bottomBounds.y, bottomBounds.width + 10, 20);
  }

  renderScore(score: number): void {
    this.ctx.fillStyle = '#FFFFFF';
    this.ctx.font = 'bold 24px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.fillText(`Score: ${score}`, this.canvas.width / 2, 40);
  }

  renderGameOver(score: number, highScore: number): void {
    // Semi-transparent overlay
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Game Over text
    this.ctx.fillStyle = '#FFFFFF';
    this.ctx.font = 'bold 48px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('Game Over', this.canvas.width / 2, this.canvas.height / 2 - 60);

    // Score
    this.ctx.font = 'bold 24px Arial';
    this.ctx.fillText(`Score: ${score}`, this.canvas.width / 2, this.canvas.height / 2 - 10);
    this.ctx.fillText(`High Score: ${highScore}`, this.canvas.width / 2, this.canvas.height / 2 + 30);

    // Restart instruction
    this.ctx.font = '18px Arial';
    this.ctx.fillText('Press SPACE to restart', this.canvas.width / 2, this.canvas.height / 2 + 80);
  }

  renderPaused(): void {
    // Semi-transparent overlay
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Paused text
    this.ctx.fillStyle = '#FFFFFF';
    this.ctx.font = 'bold 36px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('Paused', this.canvas.width / 2, this.canvas.height / 2);

    // Resume instruction
    this.ctx.font = '18px Arial';
    this.ctx.fillText('Press SPACE to resume', this.canvas.width / 2, this.canvas.height / 2 + 50);
  }

  renderGame(game: Game): void {
    this.clear();
    this.renderBackground();
    
    // Render pipes
    game.pipes.forEach(pipe => {
      if (pipe.isActive()) {
        this.renderPipe(pipe);
      }
    });
    
    // Render player
    this.renderPlayer(game.player);
    
    // Render score
    this.renderScore(game.score);
    
    // Render game state overlays
    switch (game.state) {
      case 'paused':
        this.renderPaused();
        break;
      case 'game-over':
        this.renderGameOver(game.score, game.highScore);
        break;
    }
  }
}
