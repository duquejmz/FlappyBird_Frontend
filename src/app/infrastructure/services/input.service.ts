import { Injectable } from '@angular/core';
import { Subject, Observable, fromEvent } from 'rxjs';
import { filter, map } from 'rxjs/operators';

export interface InputEvent {
  type: 'jump' | 'pause' | 'restart' | 'menu';
  timestamp: number;
}

@Injectable({
  providedIn: 'root'
})
export class InputService {
  private inputSubject = new Subject<InputEvent>();
  private isListening = false;

  constructor() {
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    // Keyboard events
    fromEvent<KeyboardEvent>(document, 'keydown')
      .pipe(
        filter(() => this.isListening),
        map(event => this.mapKeyboardEvent(event)),
        filter(inputEvent => inputEvent !== null)
      )
      .subscribe(inputEvent => {
        if (inputEvent) {
          this.inputSubject.next(inputEvent);
        }
      });

    // Mouse events
    fromEvent<MouseEvent>(document, 'click')
      .pipe(
        filter(() => this.isListening),
        map(() => ({ type: 'jump' as const, timestamp: Date.now() }))
      )
      .subscribe(inputEvent => {
        this.inputSubject.next(inputEvent);
      });

    // Touch events for mobile
    fromEvent<TouchEvent>(document, 'touchstart')
      .pipe(
        filter(() => this.isListening),
        map(() => ({ type: 'jump' as const, timestamp: Date.now() }))
      )
      .subscribe(inputEvent => {
        this.inputSubject.next(inputEvent);
      });
  }

  private mapKeyboardEvent(event: KeyboardEvent): InputEvent | null {
    switch (event.code) {
      case 'Space':
      case 'ArrowUp':
        event.preventDefault();
        return { type: 'jump', timestamp: Date.now() };
      
      case 'KeyP':
      case 'Escape':
        event.preventDefault();
        return { type: 'pause', timestamp: Date.now() };
      
      case 'KeyR':
        event.preventDefault();
        return { type: 'restart', timestamp: Date.now() };
      
      case 'KeyM':
        event.preventDefault();
        return { type: 'menu', timestamp: Date.now() };
      
      default:
        return null;
    }
  }

  startListening(): void {
    this.isListening = true;
  }

  stopListening(): void {
    this.isListening = false;
  }

  getInputEvents(): Observable<InputEvent> {
    return this.inputSubject.asObservable();
  }

  getJumpEvents(): Observable<InputEvent> {
    return this.inputSubject.asObservable().pipe(
      filter(event => event.type === 'jump')
    );
  }

  getPauseEvents(): Observable<InputEvent> {
    return this.inputSubject.asObservable().pipe(
      filter(event => event.type === 'pause')
    );
  }

  getRestartEvents(): Observable<InputEvent> {
    return this.inputSubject.asObservable().pipe(
      filter(event => event.type === 'restart')
    );
  }

  getMenuEvents(): Observable<InputEvent> {
    return this.inputSubject.asObservable().pipe(
      filter(event => event.type === 'menu')
    );
  }

  // Simulate input events programmatically
  simulateJump(): void {
    if (this.isListening) {
      this.inputSubject.next({ type: 'jump', timestamp: Date.now() });
    }
  }

  simulatePause(): void {
    if (this.isListening) {
      this.inputSubject.next({ type: 'pause', timestamp: Date.now() });
    }
  }

  simulateRestart(): void {
    if (this.isListening) {
      this.inputSubject.next({ type: 'restart', timestamp: Date.now() });
    }
  }
}
