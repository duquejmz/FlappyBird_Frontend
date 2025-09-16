export class Dimensions {
  public readonly width: number;
  public readonly height: number;

  constructor(width: number = 0, height: number = 0) {
    if (width < 0 || height < 0) {
      throw new Error('Dimensions cannot be negative');
    }
    this.width = width;
    this.height = height;
  }

  public scale(factor: number): Dimensions {
    if (factor < 0) {
      throw new Error('Scale factor cannot be negative');
    }
    return new Dimensions(this.width * factor, this.height * factor);
  }

  public scaleWidth(factor: number): Dimensions {
    if (factor < 0) {
      throw new Error('Scale factor cannot be negative');
    }
    return new Dimensions(this.width * factor, this.height);
  }

  public scaleHeight(factor: number): Dimensions {
    if (factor < 0) {
      throw new Error('Scale factor cannot be negative');
    }
    return new Dimensions(this.width, this.height * factor);
  }

  public getArea(): number {
    return this.width * this.height;
  }

  public getAspectRatio(): number {
    if (this.height === 0) {
      throw new Error('Cannot calculate aspect ratio with zero height');
    }
    return this.width / this.height;
  }

  public equals(other: Dimensions): boolean {
    return this.width === other.width && this.height === other.height;
  }

  public clone(): Dimensions {
    return new Dimensions(this.width, this.height);
  }

  public toString(): string {
    return `Dimensions(${this.width}x${this.height})`;
  }

  public static zero(): Dimensions {
    return new Dimensions(0, 0);
  }

  public static square(size: number): Dimensions {
    return new Dimensions(size, size);
  }

  public static fromArray(arr: [number, number]): Dimensions {
    return new Dimensions(arr[0], arr[1]);
  }

  public toArray(): [number, number] {
    return [this.width, this.height];
  }
}
