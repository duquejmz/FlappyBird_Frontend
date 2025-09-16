import { Injectable } from '@angular/core';
import { Player, Pipe } from '../../domain/entities';

export interface CollisionResult {
  hasCollision: boolean;
  collisionType: 'pipe' | 'ground' | 'ceiling' | null;
  collisionPoint?: { x: number; y: number };
}

@Injectable({
  providedIn: 'root'
})
export class CollisionDetectionService {
  
  checkPlayerCollisions(player: Player, pipes: Pipe[], canvasHeight: number): CollisionResult {
    // Check ground collision
    if (player.position.y + player.dimensions.height >= canvasHeight) {
      return {
        hasCollision: true,
        collisionType: 'ground',
        collisionPoint: { x: player.position.x, y: canvasHeight }
      };
    }

    // Check ceiling collision
    if (player.position.y <= 0) {
      return {
        hasCollision: true,
        collisionType: 'ceiling',
        collisionPoint: { x: player.position.x, y: 0 }
      };
    }

    // Check pipe collisions
    for (const pipe of pipes) {
      if (pipe.isActive()) {
        const pipeCollision = this.checkPlayerPipeCollision(player, pipe);
        if (pipeCollision.hasCollision) {
          return pipeCollision;
        }
      }
    }

    return { hasCollision: false, collisionType: null };
  }

  private checkPlayerPipeCollision(player: Player, pipe: Pipe): CollisionResult {
    const playerBounds = {
      x: player.position.x,
      y: player.position.y,
      width: player.dimensions.width,
      height: player.dimensions.height
    };

    // Get pipe bounds
    const topPipeBounds = pipe.getTopPipeBounds();
    const bottomPipeBounds = pipe.getBottomPipeBounds();

    // Check collision with top pipe
    if (this.checkRectangleCollision(playerBounds, topPipeBounds)) {
      return {
        hasCollision: true,
        collisionType: 'pipe',
        collisionPoint: {
          x: Math.max(playerBounds.x, topPipeBounds.x),
          y: Math.max(playerBounds.y, topPipeBounds.y)
        }
      };
    }

    // Check collision with bottom pipe
    if (this.checkRectangleCollision(playerBounds, bottomPipeBounds)) {
      return {
        hasCollision: true,
        collisionType: 'pipe',
        collisionPoint: {
          x: Math.max(playerBounds.x, bottomPipeBounds.x),
          y: Math.max(playerBounds.y, bottomPipeBounds.y)
        }
      };
    }

    return { hasCollision: false, collisionType: null };
  }

  private checkRectangleCollision(
    rect1: { x: number; y: number; width: number; height: number },
    rect2: { x: number; y: number; width: number; height: number }
  ): boolean {
    return (
      rect1.x < rect2.x + rect2.width &&
      rect1.x + rect1.width > rect2.x &&
      rect1.y < rect2.y + rect2.height &&
      rect1.y + rect1.height > rect2.y
    );
  }

  checkPlayerPassedPipe(player: Player, pipe: Pipe): boolean {
    if (pipe.isPassed()) {
      return false;
    }

    // Check if player has passed the pipe (player's right edge is past pipe's right edge)
    return player.position.x > pipe.position.x + pipe.dimensions.width;
  }

  // Check if player is within scoring zone of a pipe
  checkPlayerInScoringZone(player: Player, pipe: Pipe): boolean {
    const playerCenterX = player.position.x + player.dimensions.width / 2;
    const pipeCenterX = pipe.position.x + pipe.dimensions.width / 2;
    
    // Player is in scoring zone if they're within the pipe's width
    return Math.abs(playerCenterX - pipeCenterX) <= pipe.dimensions.width / 2;
  }

  // Get distance between player and nearest pipe
  getDistanceToNearestPipe(player: Player, pipes: Pipe[]): number {
    let minDistance = Infinity;

    for (const pipe of pipes) {
      if (pipe.isActive()) {
        const distance = Math.abs(player.position.x - pipe.position.x);
        minDistance = Math.min(minDistance, distance);
      }
    }

    return minDistance === Infinity ? 0 : minDistance;
  }

  // Check if point is within bounds
  isPointInBounds(x: number, y: number, canvasWidth: number, canvasHeight: number): boolean {
    return x >= 0 && x <= canvasWidth && y >= 0 && y <= canvasHeight;
  }
}
