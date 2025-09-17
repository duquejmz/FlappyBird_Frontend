import { Position } from '../value-objects/position.vo';
import { Velocity } from '../value-objects/velocity.vo';
import { Dimensions } from '../value-objects/dimensions.vo';

export type PlayerState = 'alive' | 'dead';

export class Player {
  public id: string;
  public position: Position;
  public velocity: Velocity;
  public dimensions: Dimensions;
  public state: PlayerState;
  public rotation: number;
  public animationFrame: number;
  public lastJumpTime: number;
  public jumpForce: number;
  public gravity: number;
  public maxFallSpeed: number;
  public lives: number = 3;
  public maxLives: number = 3;
  public invulnerabilityTime: number = 2000;
  public lastHitTime: number = 0;

  constructor(
    id: string = crypto.randomUUID(),
    position: Position = new Position(100, 300),
    velocity: Velocity = new Velocity(0, 0),
    dimensions: Dimensions = new Dimensions(34, 24),
    state: PlayerState = 'alive',
    rotation: number = 0,
    animationFrame: number = 0,
    lastJumpTime: number = 0,
    jumpForce: number = -12,
    gravity: number = 0.6,
    maxFallSpeed: number = 10,
    lives: number = 3,
    maxLives: number = 3,
    invulnerabilityTime: number = 2000,
    lastHitTime: number = 0
  ) {
    this.id = id;
    this.position = position;
    this.velocity = velocity;
    this.dimensions = dimensions;
    this.state = state;
    this.rotation = rotation;
    this.animationFrame = animationFrame;
    this.lastJumpTime = lastJumpTime;
    this.jumpForce = jumpForce;
    this.gravity = gravity;
    this.maxFallSpeed = maxFallSpeed;
    this.lives = lives;
    this.maxLives = maxLives;
    this.invulnerabilityTime = invulnerabilityTime;
    this.lastHitTime = lastHitTime;
  }

  public jump(jumpStrength: number = -12): void {
    if (this.state === 'alive') {
      this.velocity.y = jumpStrength;
      this.lastJumpTime = Date.now();
    }
  }

  public applyGravity(gravity: number = 0.6): void {
    if (this.state === 'alive') {
      this.velocity.y += gravity;
    }
  }

  public updatePosition(deltaTime: number): void {
    if (this.state === 'alive') {
      this.position = new Position(
        this.position.x + this.velocity.x * deltaTime,
        this.position.y + this.velocity.y * deltaTime
      );
    }
  }

  public updateRotation(): void {
    if (this.state === 'alive') {
      // Rotate based on vertical velocity
      this.rotation = Math.max(-30, Math.min(30, this.velocity.y * 3));
    }
  }

  public updateAnimation(): void {
    this.animationFrame = (this.animationFrame + 1) % 3; // 3 frame animation cycle
  }

  public die(): void {
    this.state = 'dead';
    this.velocity.x = 0;
  }

  public reset(): void {
    this.position = new Position(100, 300);
    this.velocity = new Velocity(0, 0);
    this.state = 'alive';
    this.rotation = 0;
    this.animationFrame = 0;
    this.lastJumpTime = 0;
  }

  public getBounds(): { x: number; y: number; width: number; height: number } {
    return {
      x: this.position.x,
      y: this.position.y,
      width: this.dimensions.width,
      height: this.dimensions.height
    };
  }

  public isAlive(): boolean {
    return this.state === 'alive';
  }

  public isDead(): boolean {
    return this.state === 'dead';
  }

  public isInvulnerable(): boolean {
    return Date.now() - this.lastHitTime < this.invulnerabilityTime;
  }

  public takeDamage(): boolean {
    if (this.isInvulnerable() || this.state === 'dead') {
      return false; // No damage taken
    }

    this.lives--;
    this.lastHitTime = Date.now();

    if (this.lives <= 0) {
      this.die();
      return true; // Player died
    }

    return false; // Player still alive
  }

  public heal(amount: number = 1): void {
    this.lives = Math.min(this.lives + amount, this.maxLives);
  }

  public resetLives(): void {
    this.lives = this.maxLives;
    this.lastHitTime = 0;
  }

  public getLivesPercentage(): number {
    return (this.lives / this.maxLives) * 100;
  }

  public clone(): Player {
    return new Player(
      this.id,
      this.position.clone(),
      this.velocity.clone(),
      this.dimensions.clone(),
      this.state,
      this.rotation,
      this.animationFrame,
      this.lastJumpTime,
      this.jumpForce,
      this.gravity,
      this.maxFallSpeed,
      this.lives,
      this.maxLives,
      this.invulnerabilityTime,
      this.lastHitTime
    );
  }
}
