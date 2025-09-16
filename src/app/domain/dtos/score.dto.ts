export interface ScoreDto {
  alias: string;
  points: number;
}

export interface ScoreResponseDto {
  id: number;
  alias: string;
  points: number;
  maxCombo?: number;
  durationSec?: number;
  metadata?: string;
  sessionId?: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}
