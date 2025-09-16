export interface IAudioService {
  loadSound(soundName: string, url: string): Promise<void>;
  playSound(soundName: string, volume?: number): void;
  stopSound(soundName: string): void;
  pauseSound(soundName: string): void;
  resumeSound(soundName: string): void;
  setMasterVolume(volume: number): void;
  getMasterVolume(): number;
  muteAll(): void;
  unmuteAll(): void;
}
