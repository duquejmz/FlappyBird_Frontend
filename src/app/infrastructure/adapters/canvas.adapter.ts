import { Injectable } from '@angular/core';

export interface ICanvasAdapter {
  createCanvas(width: number, height: number): HTMLCanvasElement;
  getContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D | null;
  resizeCanvas(canvas: HTMLCanvasElement, width: number, height: number): void;
  clearCanvas(ctx: CanvasRenderingContext2D, width: number, height: number): void;
  setCanvasSize(canvas: HTMLCanvasElement, width: number, height: number): void;
}

@Injectable({
  providedIn: 'root'
})
export class CanvasAdapter implements ICanvasAdapter {

  createCanvas(width: number, height: number): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    this.setCanvasSize(canvas, width, height);
    return canvas;
  }

  getContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D | null {
    try {
      const context = canvas.getContext('2d');
      if (!context) {
        console.error('Could not get 2D context from canvas');
        return null;
      }
      return context;
    } catch (error) {
      console.error('Error getting canvas context:', error);
      return null;
    }
  }

  resizeCanvas(canvas: HTMLCanvasElement, width: number, height: number): void {
    this.setCanvasSize(canvas, width, height);
  }

  clearCanvas(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    try {
      ctx.clearRect(0, 0, width, height);
    } catch (error) {
      console.error('Error clearing canvas:', error);
    }
  }

  setCanvasSize(canvas: HTMLCanvasElement, width: number, height: number): void {
    try {
      // Set the actual size of the canvas
      canvas.width = width;
      canvas.height = height;
      
      // Set the display size (CSS)
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
    } catch (error) {
      console.error('Error setting canvas size:', error);
    }
  }

  // Utility methods for common canvas operations
  drawRectangle(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    height: number,
    fillStyle?: string,
    strokeStyle?: string
  ): void {
    try {
      if (fillStyle) {
        ctx.fillStyle = fillStyle;
        ctx.fillRect(x, y, width, height);
      }
      
      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.strokeRect(x, y, width, height);
      }
    } catch (error) {
      console.error('Error drawing rectangle:', error);
    }
  }

  drawCircle(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radius: number,
    fillStyle?: string,
    strokeStyle?: string
  ): void {
    try {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      
      if (fillStyle) {
        ctx.fillStyle = fillStyle;
        ctx.fill();
      }
      
      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.stroke();
      }
    } catch (error) {
      console.error('Error drawing circle:', error);
    }
  }

  drawText(
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    font?: string,
    fillStyle?: string,
    textAlign?: CanvasTextAlign
  ): void {
    try {
      if (font) ctx.font = font;
      if (fillStyle) ctx.fillStyle = fillStyle;
      if (textAlign) ctx.textAlign = textAlign;
      
      ctx.fillText(text, x, y);
    } catch (error) {
      console.error('Error drawing text:', error);
    }
  }

  createLinearGradient(
    ctx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    colorStops: Array<{ offset: number; color: string }>
  ): CanvasGradient | null {
    try {
      const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
      colorStops.forEach(stop => {
        gradient.addColorStop(stop.offset, stop.color);
      });
      return gradient;
    } catch (error) {
      console.error('Error creating linear gradient:', error);
      return null;
    }
  }

  saveCanvasAsImage(canvas: HTMLCanvasElement, filename: string = 'canvas-image.png'): void {
    try {
      const link = document.createElement('a');
      link.download = filename;
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error('Error saving canvas as image:', error);
    }
  }
}
