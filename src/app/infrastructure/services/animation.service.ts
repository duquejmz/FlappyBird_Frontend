import { Injectable } from '@angular/core';
import { Subject, Observable, animationFrameScheduler } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';

export interface AnimationFrame {
  timestamp: number;
  deltaTime: number;
}

@Injectable({
  providedIn: 'root'
})
export class AnimationService {
  private animationSubject = new Subject<AnimationFrame>();
  private stopSubject = new Subject<void>();
  private isRunning = false;
  private lastTimestamp = 0;
  private animationId: number | null = null;

  start(): void {
    if (this.isRunning) return;

    this.isRunning = true;
    this.lastTimestamp = performance.now();
    this.animate();
  }

  stop(): void {
    if (!this.isRunning) return;

    this.isRunning = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    this.stopSubject.next();
  }

  pause(): void {
    this.stop();
  }

  resume(): void {
    this.start();
  }

  private animate = (): void => {
    if (!this.isRunning) return;

    const currentTimestamp = performance.now();
    const deltaTime = (currentTimestamp - this.lastTimestamp) / 1000; // Convert to seconds
    
    this.animationSubject.next({
      timestamp: currentTimestamp,
      deltaTime: Math.min(deltaTime, 0.016) // Cap at ~60fps to prevent large jumps
    });

    this.lastTimestamp = currentTimestamp;
    this.animationId = requestAnimationFrame(this.animate);
  };

  getAnimationFrames(): Observable<AnimationFrame> {
    return this.animationSubject.asObservable().pipe(
      takeUntil(this.stopSubject)
    );
  }

  // Get animation frames with a specific target FPS
  getAnimationFramesWithFPS(targetFPS: number): Observable<AnimationFrame> {
    const targetFrameTime = 1000 / targetFPS;
    let lastEmitTime = 0;

    return this.animationSubject.asObservable().pipe(
      takeUntil(this.stopSubject),
      map(frame => {
        const now = frame.timestamp;
        if (now - lastEmitTime >= targetFrameTime) {
          lastEmitTime = now;
          return frame;
        }
        return null;
      }),
      map(frame => frame!)
    );
  }

  isAnimating(): boolean {
    return this.isRunning;
  }

  // Utility methods for common animations
  lerp(start: number, end: number, factor: number): number {
    return start + (end - start) * factor;
  }

  easeInOut(t: number): number {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }

  easeIn(t: number): number {
    return t * t;
  }

  easeOut(t: number): number {
    return t * (2 - t);
  }

  // Animate a value over time
  animateValue(
    startValue: number,
    endValue: number,
    duration: number,
    easingFunction: (t: number) => number = (t) => t
  ): Observable<number> {
    return new Observable(observer => {
      const startTime = performance.now();
      
      const animate = () => {
        const currentTime = performance.now();
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / (duration * 1000), 1);
        
        const easedProgress = easingFunction(progress);
        const currentValue = this.lerp(startValue, endValue, easedProgress);
        
        observer.next(currentValue);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          observer.complete();
        }
      };
      
      animate();
    });
  }
}
