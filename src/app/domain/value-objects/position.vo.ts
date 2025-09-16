export class Position {
  public readonly x: number;
  public readonly y: number;

  constructor(x: number = 0, y: number = 0) {
    this.x = x;
    this.y = y;
  }

  public add(other: Position): Position {
    return new Position(this.x + other.x, this.y + other.y);
  }

  public subtract(other: Position): Position {
    return new Position(this.x - other.x, this.y - other.y);
  }

  public multiply(scalar: number): Position {
    return new Position(this.x * scalar, this.y * scalar);
  }

  public divide(scalar: number): Position {
    if (scalar === 0) {
      throw new Error('Cannot divide by zero');
    }
    return new Position(this.x / scalar, this.y / scalar);
  }

  public distanceTo(other: Position): number {
    const dx = this.x - other.x;
    const dy = this.y - other.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  public equals(other: Position): boolean {
    return this.x === other.x && this.y === other.y;
  }

  public clone(): Position {
    return new Position(this.x, this.y);
  }

  public toString(): string {
    return `Position(${this.x}, ${this.y})`;
  }

  public static zero(): Position {
    return new Position(0, 0);
  }

  public static fromArray(arr: [number, number]): Position {
    return new Position(arr[0], arr[1]);
  }

  public toArray(): [number, number] {
    return [this.x, this.y];
  }
}
