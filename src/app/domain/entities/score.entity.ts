export class Score {
  public id: number = 0;
  public alias: string;
  public points: number;
  public maxCombo?: number;
  public durationSec?: number;
  public metadata?: string;
  public sessionId?: string;
  public createdAt: Date;
  public session?: any; // Session entity reference

  private constructor(alias: string, points: number, maxCombo?: number, durationSec?: number, metadata?: string, sessionId?: string) {
    this.alias = alias;
    this.points = points;
    this.maxCombo = maxCombo;
    this.durationSec = durationSec;
    this.metadata = metadata;
    this.sessionId = sessionId;
    this.createdAt = new Date();
  }

  public static create(alias: string, points: number, sessionId?: string): Score {
    return new Score(alias, points, undefined, undefined, undefined, sessionId);
  }

  public isHighScore(currentHighScore: number): boolean {
    return this.points > currentHighScore;
  }

  public getFormattedTime(): string {
    if (!this.durationSec) return '0s';

    const minutes = Math.floor(this.durationSec / 60);
    const remainingSeconds = this.durationSec % 60;

    if (minutes > 0) {
      return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    return `${remainingSeconds}s`;
  }

  public getFormattedDate(): string {
    return this.createdAt.toLocaleDateString();
  }

  public getFormattedDateTime(): string {
    return this.createdAt.toLocaleString();
  }

  public clone(): Score {
    const cloned = new Score(this.alias, this.points, this.maxCombo, this.durationSec, this.metadata, this.sessionId);
    cloned.id = this.id;
    cloned.createdAt = new Date(this.createdAt);
    return cloned;
  }

  public toJSON(): any {
    return {
      id: this.id,
      alias: this.alias,
      points: this.points,
      maxCombo: this.maxCombo,
      durationSec: this.durationSec,
      metadata: this.metadata,
      sessionId: this.sessionId,
      createdAt: this.createdAt.toISOString()
    };
  }

  public static fromJSON(json: any): Score {
    const score = new Score(json.alias, json.points, json.maxCombo, json.durationSec, json.metadata, json.sessionId);
    score.id = json.id;

    // Handle different date formats from backend
    try {
      if (json.createdAt) {
        // Handle ISO format with microseconds (e.g., "2025-09-16T23:54:05.3016133")
        let dateString = json.createdAt;
        if (dateString.includes('.') && !dateString.includes('Z')) {
          // Add Z if missing timezone info
          dateString = dateString + 'Z';
        }
        score.createdAt = new Date(dateString);
      } else {
        score.createdAt = new Date();
      }
    } catch (error) {
      console.warn('Error parsing date:', json.createdAt, error);
      score.createdAt = new Date();
    }

    return score;
  }
}
