export class Session {
  public sessionId: string;
  public alias?: string;
  public startedAt: Date;
  public endedAt?: Date;
  public metadata?: string;

  private constructor() {
    this.sessionId = crypto.randomUUID();
    this.startedAt = new Date();
  }

  public static create(alias?: string, metadata?: string): Session {
    const session = new Session();
    session.alias = alias;
    session.metadata = metadata;
    return session;
  }

  public static fromJSON(json: any): Session {
    const session = new Session();
    session.sessionId = json.sessionId;
    session.alias = json.alias;
    session.startedAt = new Date(json.startedAt);
    session.endedAt = json.endedAt ? new Date(json.endedAt) : undefined;
    session.metadata = json.metadata;
    return session;
  }

  public toJSON(): any {
    return {
      sessionId: this.sessionId,
      alias: this.alias,
      startedAt: this.startedAt.toISOString(),
      endedAt: this.endedAt?.toISOString(),
      metadata: this.metadata
    };
  }

  public end(): void {
    this.endedAt = new Date();
  }
}
