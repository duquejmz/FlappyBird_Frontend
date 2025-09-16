import { Injectable } from '@angular/core';

export interface IAudioAdapter {
  createContext(): AudioContext | null;
  loadAudioBuffer(url: string): Promise<AudioBuffer | null>;
  playBuffer(buffer: AudioBuffer, volume?: number): void;
  createOscillator(frequency: number, type: OscillatorType): OscillatorNode | null;
  createGainNode(volume: number): GainNode | null;
}

@Injectable({
  providedIn: 'root'
})
export class WebAudioAdapter implements IAudioAdapter {
  private audioContext: AudioContext | null = null;

  constructor() {
    this.initializeContext();
  }

  private initializeContext(): void {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (error) {
      console.warn('Web Audio API not supported:', error);
    }
  }

  createContext(): AudioContext | null {
    if (!this.audioContext) {
      this.initializeContext();
    }
    return this.audioContext;
  }

  async loadAudioBuffer(url: string): Promise<AudioBuffer | null> {
    if (!this.audioContext) return null;

    try {
      const response = await fetch(url);
      const arrayBuffer = await response.arrayBuffer();
      return await this.audioContext.decodeAudioData(arrayBuffer);
    } catch (error) {
      console.error('Failed to load audio buffer:', error);
      return null;
    }
  }

  playBuffer(buffer: AudioBuffer, volume: number = 1): void {
    if (!this.audioContext || !buffer) return;

    try {
      const source = this.audioContext.createBufferSource();
      const gainNode = this.audioContext.createGain();
      
      source.buffer = buffer;
      gainNode.gain.value = Math.max(0, Math.min(1, volume));
      
      source.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      source.start();
    } catch (error) {
      console.error('Failed to play audio buffer:', error);
    }
  }

  createOscillator(frequency: number, type: OscillatorType = 'sine'): OscillatorNode | null {
    if (!this.audioContext) return null;

    try {
      const oscillator = this.audioContext.createOscillator();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
      return oscillator;
    } catch (error) {
      console.error('Failed to create oscillator:', error);
      return null;
    }
  }

  createGainNode(volume: number = 1): GainNode | null {
    if (!this.audioContext) return null;

    try {
      const gainNode = this.audioContext.createGain();
      gainNode.gain.setValueAtTime(Math.max(0, Math.min(1, volume)), this.audioContext.currentTime);
      return gainNode;
    } catch (error) {
      console.error('Failed to create gain node:', error);
      return null;
    }
  }

  playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.5): void {
    if (!this.audioContext) return;

    try {
      const oscillator = this.createOscillator(frequency, type);
      const gainNode = this.createGainNode(volume);
      
      if (!oscillator || !gainNode) return;

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      // Fade out to prevent clicking
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
      
      oscillator.start();
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch (error) {
      console.error('Failed to play tone:', error);
    }
  }

  resumeContext(): void {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
  }

  suspendContext(): void {
    if (this.audioContext && this.audioContext.state === 'running') {
      this.audioContext.suspend();
    }
  }
}
