export interface IAnimationService {
  startGameLoop(callback: (deltaTime: number) => void): void;
  stopGameLoop(): void;
  pauseGameLoop(): void;
  resumeGameLoop(): void;
  getCurrentFrame(): number;
  getFPS(): number;
  setTargetFPS(fps: number): void;
}
