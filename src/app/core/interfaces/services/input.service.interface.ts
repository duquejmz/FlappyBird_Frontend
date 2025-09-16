import { Observable } from 'rxjs';

export interface IInputService {
  keyDown$: Observable<string>;
  keyUp$: Observable<string>;
  mouseClick$: Observable<{ x: number; y: number }>;
  touchStart$: Observable<{ x: number; y: number }>;
  touchEnd$: Observable<{ x: number; y: number }>;
  
  initialize(): void;
  destroy(): void;
  isKeyPressed(key: string): boolean;
}
