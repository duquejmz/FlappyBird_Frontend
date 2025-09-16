export class Score {
  public id: string;
  public value: number;
  public playerName: string;
  public timestamp: Date;
  public gameId: string;
  public playTime: number; // in milliseconds
  public difficulty: number;

  constructor(
    id: string = crypto.randomUUID(),
    value: number = 0,
    playerName: string = 'Anonymous',
    timestamp: Date = new Date(),
    gameId: string = '',
    playTime: number = 0,
    difficulty: number = 1
  ) {
    this.id = id;
    this.value = value;
    this.playerName = playerName;
    this.timestamp = timestamp;
    this.gameId = gameId;
    this.playTime = playTime;
    this.difficulty = difficulty;
  }

  public isHighScore(currentHighScore: number): boolean {
    return this.value > currentHighScore;
  }

  public getFormattedTime(): string {
    const seconds = Math.floor(this.playTime / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    
    if (minutes > 0) {
      return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    return `${remainingSeconds}s`;
  }

  public getFormattedDate(): string {
    return this.timestamp.toLocaleDateString();
  }

  public getFormattedDateTime(): string {
    return this.timestamp.toLocaleString();
  }

  public clone(): Score {
    return new Score(
      this.id,
      this.value,
      this.playerName,
      new Date(this.timestamp),
      this.gameId,
      this.playTime,
      this.difficulty
    );
  }

  public toJSON(): any {
    return {
      id: this.id,
      value: this.value,
      playerName: this.playerName,
      timestamp: this.timestamp.toISOString(),
      gameId: this.gameId,
      playTime: this.playTime,
      difficulty: this.difficulty
    };
  }

  public static fromJSON(json: any): Score {
    return new Score(
      json.id,
      json.value,
      json.playerName,
      new Date(json.timestamp),
      json.gameId,
      json.playTime,
      json.difficulty
    );
  }
}
