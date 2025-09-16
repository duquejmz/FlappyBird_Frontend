import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { 
  GAME_REPOSITORY_TOKEN,
  SCORE_REPOSITORY_TOKEN,
  PLAYER_REPOSITORY_TOKEN,
  CANVAS_RENDER_SERVICE_TOKEN,
  AUDIO_SERVICE_TOKEN,
  INPUT_SERVICE_TOKEN,
  COLLISION_DETECTION_SERVICE_TOKEN,
  ANIMATION_SERVICE_TOKEN,
  START_GAME_USE_CASE_TOKEN,
  PAUSE_GAME_USE_CASE_TOKEN,
  RESUME_GAME_USE_CASE_TOKEN,
  END_GAME_USE_CASE_TOKEN,
  UPDATE_PLAYER_POSITION_USE_CASE_TOKEN,
  CHECK_COLLISION_USE_CASE_TOKEN,
  UPDATE_SCORE_USE_CASE_TOKEN,
  SAVE_HIGH_SCORE_USE_CASE_TOKEN,
  GET_LEADERBOARD_USE_CASE_TOKEN,
  RESET_SCORE_USE_CASE_TOKEN
} from './core/constants/injection-tokens.constants';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    
    // Repository providers - will be implemented in Infrastructure layer
    // { provide: GAME_REPOSITORY_TOKEN, useClass: GameRepository },
    // { provide: SCORE_REPOSITORY_TOKEN, useClass: ScoreRepository },
    // { provide: PLAYER_REPOSITORY_TOKEN, useClass: PlayerRepository },
    
    // Service providers - will be implemented in Infrastructure layer
    // { provide: CANVAS_RENDER_SERVICE_TOKEN, useClass: CanvasRenderService },
    // { provide: AUDIO_SERVICE_TOKEN, useClass: AudioService },
    // { provide: INPUT_SERVICE_TOKEN, useClass: InputService },
    // { provide: COLLISION_DETECTION_SERVICE_TOKEN, useClass: CollisionDetectionService },
    // { provide: ANIMATION_SERVICE_TOKEN, useClass: AnimationService },
    
    // Use Case providers - will be implemented in Domain layer
    // { provide: START_GAME_USE_CASE_TOKEN, useClass: StartGameUseCase },
    // { provide: PAUSE_GAME_USE_CASE_TOKEN, useClass: PauseGameUseCase },
    // { provide: RESUME_GAME_USE_CASE_TOKEN, useClass: ResumeGameUseCase },
    // { provide: END_GAME_USE_CASE_TOKEN, useClass: EndGameUseCase },
    // { provide: UPDATE_PLAYER_POSITION_USE_CASE_TOKEN, useClass: UpdatePlayerPositionUseCase },
    // { provide: CHECK_COLLISION_USE_CASE_TOKEN, useClass: CheckCollisionUseCase },
    // { provide: UPDATE_SCORE_USE_CASE_TOKEN, useClass: UpdateScoreUseCase },
    // { provide: SAVE_HIGH_SCORE_USE_CASE_TOKEN, useClass: SaveHighScoreUseCase },
    // { provide: GET_LEADERBOARD_USE_CASE_TOKEN, useClass: GetLeaderboardUseCase },
    // { provide: RESET_SCORE_USE_CASE_TOKEN, useClass: ResetScoreUseCase }
  ]
};
