import { Player } from './player.entity';
import { Pipe } from './pipe.entity';

export type GameState = 'menu' | 'playing' | 'paused' | 'game-over';

export class Game {
  public id: string;
  public state: GameState;
  public score: number;
  public highScore: number;
  public level: number;
  public player: Player;
  public pipes: Pipe[];
  public startTime: Date;
  public endTime?: Date;
  public isPaused: boolean;
  public gameSpeed: number;
  public difficulty: number;

  constructor(
    id: string = crypto.randomUUID(),
    state: GameState = 'menu',
    score: number = 0,
    highScore: number = 0,
    level: number = 1,
    player: Player = new Player(),
    pipes: Pipe[] = [],
    startTime: Date = new Date(),
    gameSpeed: number = 1,
    difficulty: number = 1
  ) {
    this.id = id;
    this.state = state;
    this.score = score;
    this.highScore = highScore;
    this.level = level;
    this.player = player;
    this.pipes = pipes;
    this.startTime = startTime;
    this.isPaused = false;
    this.gameSpeed = gameSpeed;
    this.difficulty = difficulty;
  }

  public start(): void {
    this.state = 'playing';
    this.score = 0;
    this.startTime = new Date();
    this.isPaused = false;
    this.player.reset();
    this.pipes = [];
  }

  public pause(): void {
    if (this.state === 'playing') {
      this.state = 'paused';
      this.isPaused = true;
    }
  }

  public resume(): void {
    if (this.state === 'paused') {
      this.state = 'playing';
      this.isPaused = false;
    }
  }

  public end(): void {
    this.state = 'game-over';
    this.endTime = new Date();
    this.isPaused = false;
    
    if (this.score > this.highScore) {
      this.highScore = this.score;
    }
  }

  public incrementScore(points: number = 1): void {
    this.score += points;
  }

  public isPlaying(): boolean {
    return this.state === 'playing' && !this.isPaused;
  }

  public getPlayTime(): number {
    const endTime = this.endTime || new Date();
    return endTime.getTime() - this.startTime.getTime();
  }

  public clone(): Game {
    return new Game(
      this.id,
      this.state,
      this.score,
      this.highScore,
      this.level,
      this.player.clone(),
      this.pipes.map(pipe => pipe.clone()),
      new Date(this.startTime),
      this.gameSpeed,
      this.difficulty
    );
  }
}
