export class Velocity {
  public x: number;
  public y: number;

  constructor(x: number = 0, y: number = 0) {
    this.x = x;
    this.y = y;
  }

  public add(other: Velocity): Velocity {
    return new Velocity(this.x + other.x, this.y + other.y);
  }

  public subtract(other: Velocity): Velocity {
    return new Velocity(this.x - other.x, this.y - other.y);
  }

  public multiply(scalar: number): Velocity {
    return new Velocity(this.x * scalar, this.y * scalar);
  }

  public divide(scalar: number): Velocity {
    if (scalar === 0) {
      throw new Error('Cannot divide by zero');
    }
    return new Velocity(this.x / scalar, this.y / scalar);
  }

  public magnitude(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }

  public normalize(): Velocity {
    const mag = this.magnitude();
    if (mag === 0) {
      return new Velocity(0, 0);
    }
    return new Velocity(this.x / mag, this.y / mag);
  }

  public limit(maxMagnitude: number): Velocity {
    const mag = this.magnitude();
    if (mag > maxMagnitude) {
      return this.normalize().multiply(maxMagnitude);
    }
    return this.clone();
  }

  public setMagnitude(magnitude: number): Velocity {
    return this.normalize().multiply(magnitude);
  }

  public equals(other: Velocity): boolean {
    return this.x === other.x && this.y === other.y;
  }

  public clone(): Velocity {
    return new Velocity(this.x, this.y);
  }

  public toString(): string {
    return `Velocity(${this.x}, ${this.y})`;
  }

  public static zero(): Velocity {
    return new Velocity(0, 0);
  }

  public static fromArray(arr: [number, number]): Velocity {
    return new Velocity(arr[0], arr[1]);
  }

  public toArray(): [number, number] {
    return [this.x, this.y];
  }
}
