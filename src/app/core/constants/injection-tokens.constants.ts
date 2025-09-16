import { InjectionToken } from '@angular/core';
import { 
  IGameRepository, 
  IScoreRepository, 
  IPlayerRepository 
} from '../interfaces/repositories';
import { 
  ICanvasRenderService, 
  IAudioService, 
  IInputService, 
  ICollisionDetectionService, 
  IAnimationService 
} from '../interfaces/services';
import { 
  IStartGameUseCase, 
  IPauseGameUseCase, 
  IResumeGameUseCase, 
  IEndGameUseCase, 
  IUpdatePlayerPositionUseCase, 
  ICheckCollisionUseCase,
  IUpdateScoreUseCase,
  ISaveHighScoreUseCase,
  IGetLeaderboardUseCase,
  IResetScoreUseCase
} from '../interfaces/use-cases';

// Repository Tokens
export const GAME_REPOSITORY_TOKEN = new InjectionToken<IGameRepository>('GameRepository');
export const SCORE_REPOSITORY_TOKEN = new InjectionToken<IScoreRepository>('ScoreRepository');
export const PLAYER_REPOSITORY_TOKEN = new InjectionToken<IPlayerRepository>('PlayerRepository');

// Service Tokens
export const CANVAS_RENDER_SERVICE_TOKEN = new InjectionToken<ICanvasRenderService>('CanvasRenderService');
export const AUDIO_SERVICE_TOKEN = new InjectionToken<IAudioService>('AudioService');
export const INPUT_SERVICE_TOKEN = new InjectionToken<IInputService>('InputService');
export const COLLISION_DETECTION_SERVICE_TOKEN = new InjectionToken<ICollisionDetectionService>('CollisionDetectionService');
export const ANIMATION_SERVICE_TOKEN = new InjectionToken<IAnimationService>('AnimationService');

// Use Case Tokens
export const START_GAME_USE_CASE_TOKEN = new InjectionToken<IStartGameUseCase>('StartGameUseCase');
export const PAUSE_GAME_USE_CASE_TOKEN = new InjectionToken<IPauseGameUseCase>('PauseGameUseCase');
export const RESUME_GAME_USE_CASE_TOKEN = new InjectionToken<IResumeGameUseCase>('ResumeGameUseCase');
export const END_GAME_USE_CASE_TOKEN = new InjectionToken<IEndGameUseCase>('EndGameUseCase');
export const UPDATE_PLAYER_POSITION_USE_CASE_TOKEN = new InjectionToken<IUpdatePlayerPositionUseCase>('UpdatePlayerPositionUseCase');
export const CHECK_COLLISION_USE_CASE_TOKEN = new InjectionToken<ICheckCollisionUseCase>('CheckCollisionUseCase');
export const UPDATE_SCORE_USE_CASE_TOKEN = new InjectionToken<IUpdateScoreUseCase>('UpdateScoreUseCase');
export const SAVE_HIGH_SCORE_USE_CASE_TOKEN = new InjectionToken<ISaveHighScoreUseCase>('SaveHighScoreUseCase');
export const GET_LEADERBOARD_USE_CASE_TOKEN = new InjectionToken<IGetLeaderboardUseCase>('GetLeaderboardUseCase');
export const RESET_SCORE_USE_CASE_TOKEN = new InjectionToken<IResetScoreUseCase>('ResetScoreUseCase');
