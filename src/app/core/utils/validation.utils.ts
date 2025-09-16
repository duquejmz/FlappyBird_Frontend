export class ValidationUtils {
  static isNumber(value: any): value is number {
    return typeof value === 'number' && !isNaN(value) && isFinite(value);
  }

  static isPositiveNumber(value: any): boolean {
    return this.isNumber(value) && value > 0;
  }

  static isNonNegativeNumber(value: any): boolean {
    return this.isNumber(value) && value >= 0;
  }

  static isString(value: any): value is string {
    return typeof value === 'string';
  }

  static isNonEmptyString(value: any): boolean {
    return this.isString(value) && value.trim().length > 0;
  }

  static isBoolean(value: any): value is boolean {
    return typeof value === 'boolean';
  }

  static isObject(value: any): boolean {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  static isArray(value: any): value is any[] {
    return Array.isArray(value);
  }

  static isValidScore(score: any): boolean {
    return this.isNonNegativeNumber(score) && Number.isInteger(score);
  }

  static isValidPosition(x: any, y: any): boolean {
    return this.isNumber(x) && this.isNumber(y);
  }

  static isValidDimensions(width: any, height: any): boolean {
    return this.isPositiveNumber(width) && this.isPositiveNumber(height);
  }

  static isValidPlayerName(name: any): boolean {
    return this.isString(name) && name.trim().length >= 1 && name.trim().length <= 20;
  }

  static sanitizePlayerName(name: string): string {
    return name.trim().replace(/[^a-zA-Z0-9\s]/g, '').substring(0, 20);
  }

  static isInRange(value: number, min: number, max: number): boolean {
    return this.isNumber(value) && value >= min && value <= max;
  }
}
