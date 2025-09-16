import { Position } from '../value-objects/position.vo';
import { Dimensions } from '../value-objects/dimensions.vo';

export type PipeState = 'active' | 'passed' | 'inactive';

export class Pipe {
  public id: string;
  public position: Position;
  public dimensions: Dimensions;
  public gapHeight: number;
  public gapY: number;
  public state: PipeState;
  public speed: number;
  public hasBeenPassed: boolean;

  constructor(
    id: string = crypto.randomUUID(),
    position: Position = new Position(800, 0),
    dimensions: Dimensions = new Dimensions(80, 600),
    gapHeight: number = 200,
    gapY: number = 200,
    state: PipeState = 'active',
    speed: number = 3,
    hasBeenPassed: boolean = false
  ) {
    this.id = id;
    this.position = position;
    this.dimensions = dimensions;
    this.gapHeight = gapHeight;
    this.gapY = gapY;
    this.state = state;
    this.speed = speed;
    this.hasBeenPassed = hasBeenPassed;
  }

  public update(deltaTime: number): void {
    if (this.state === 'active') {
      // Create a new position instead of modifying the readonly property
      this.position = new Position(
        this.position.x - this.speed * deltaTime,
        this.position.y
      );
      
      // Mark as inactive if it's off screen
      if (this.position.x + this.dimensions.width < 0) {
        this.state = 'inactive';
      }
    }
  }

  public markAsPassed(): void {
    if (!this.hasBeenPassed) {
      this.hasBeenPassed = true;
      this.state = 'passed';
    }
  }

  public getTopPipeBounds(): { x: number; y: number; width: number; height: number } {
    return {
      x: this.position.x,
      y: 0,
      width: this.dimensions.width,
      height: this.gapY
    };
  }

  public getBottomPipeBounds(): { x: number; y: number; width: number; height: number } {
    return {
      x: this.position.x,
      y: this.gapY + this.gapHeight,
      width: this.dimensions.width,
      height: this.dimensions.height - (this.gapY + this.gapHeight)
    };
  }

  public getGapBounds(): { x: number; y: number; width: number; height: number } {
    return {
      x: this.position.x,
      y: this.gapY,
      width: this.dimensions.width,
      height: this.gapHeight
    };
  }

  public isOffScreen(): boolean {
    return this.position.x + this.dimensions.width < 0;
  }

  public isActive(): boolean {
    return this.state === 'active';
  }

  public isPassed(): boolean {
    return this.hasBeenPassed;
  }

  public clone(): Pipe {
    return new Pipe(
      this.id,
      this.position.clone(),
      this.dimensions.clone(),
      this.gapHeight,
      this.gapY,
      this.state,
      this.speed,
      this.hasBeenPassed
    );
  }

  public static createRandomPipe(x: number, canvasHeight: number, minHeight: number = 50, maxHeight: number = 400): Pipe {
    const gapHeight = 200;
    const minGapY = minHeight;
    const maxGapY = canvasHeight - gapHeight - minHeight;
    const gapY = Math.random() * (maxGapY - minGapY) + minGapY;

    return new Pipe(
      crypto.randomUUID(),
      new Position(x, 0),
      new Dimensions(80, canvasHeight),
      gapHeight,
      gapY,
      'active',
      3,
      false
    );
  }
}
