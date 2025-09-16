export class MathUtils {
  static clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
  }

  static lerp(start: number, end: number, factor: number): number {
    return start + (end - start) * factor;
  }

  static randomBetween(min: number, max: number): number {
    return Math.random() * (max - min) + min;
  }

  static randomIntBetween(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static distance(x1: number, y1: number, x2: number, y2: number): number {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
  }

  static degreesToRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  static radiansToDegrees(radians: number): number {
    return radians * (180 / Math.PI);
  }

  static isPointInRectangle(
    pointX: number, 
    pointY: number, 
    rectX: number, 
    rectY: number, 
    rectWidth: number, 
    rectHeight: number
  ): boolean {
    return pointX >= rectX && 
           pointX <= rectX + rectWidth && 
           pointY >= rectY && 
           pointY <= rectY + rectHeight;
  }

  static rectanglesIntersect(
    rect1X: number, rect1Y: number, rect1Width: number, rect1Height: number,
    rect2X: number, rect2Y: number, rect2Width: number, rect2Height: number
  ): boolean {
    return rect1X < rect2X + rect2Width &&
           rect1X + rect1Width > rect2X &&
           rect1Y < rect2Y + rect2Height &&
           rect1Y + rect1Height > rect2Y;
  }
}
