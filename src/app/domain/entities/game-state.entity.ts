export class GameStateManager {
  public id: string;
  public currentState: 'menu' | 'playing' | 'paused' | 'game-over';
  public previousState: 'menu' | 'playing' | 'paused' | 'game-over' | null;
  public stateChangedAt: Date;
  public stateHistory: Array<{ state: string; timestamp: Date }>;

  constructor(
    id: string = crypto.randomUUID(),
    currentState: 'menu' | 'playing' | 'paused' | 'game-over' = 'menu',
    previousState: 'menu' | 'playing' | 'paused' | 'game-over' | null = null,
    stateChangedAt: Date = new Date(),
    stateHistory: Array<{ state: string; timestamp: Date }> = []
  ) {
    this.id = id;
    this.currentState = currentState;
    this.previousState = previousState;
    this.stateChangedAt = stateChangedAt;
    this.stateHistory = stateHistory;
  }

  public changeState(newState: 'menu' | 'playing' | 'paused' | 'game-over'): void {
    if (this.currentState !== newState) {
      this.previousState = this.currentState;
      this.currentState = newState;
      this.stateChangedAt = new Date();
      
      this.stateHistory.push({
        state: newState,
        timestamp: new Date()
      });
    }
  }

  public canTransitionTo(targetState: 'menu' | 'playing' | 'paused' | 'game-over'): boolean {
    const validTransitions: Record<string, string[]> = {
      'menu': ['playing'],
      'playing': ['paused', 'game-over'],
      'paused': ['playing', 'menu', 'game-over'],
      'game-over': ['menu', 'playing']
    };

    return validTransitions[this.currentState]?.includes(targetState) || false;
  }

  public revertToPreviousState(): void {
    if (this.previousState) {
      const temp = this.currentState;
      this.currentState = this.previousState;
      this.previousState = temp;
      this.stateChangedAt = new Date();
    }
  }

  public isInState(state: 'menu' | 'playing' | 'paused' | 'game-over'): boolean {
    return this.currentState === state;
  }

  public getTimeInCurrentState(): number {
    return Date.now() - this.stateChangedAt.getTime();
  }

  public clearHistory(): void {
    this.stateHistory = [];
  }

  public clone(): GameStateManager {
    return new GameStateManager(
      this.id,
      this.currentState,
      this.previousState,
      new Date(this.stateChangedAt),
      this.stateHistory.map(entry => ({
        state: entry.state,
        timestamp: new Date(entry.timestamp)
      }))
    );
  }
}
