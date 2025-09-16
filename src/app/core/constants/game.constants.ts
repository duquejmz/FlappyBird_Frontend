export const GAME_CONFIG = {
  CANVAS: {
    WIDTH: 800,
    HEIGHT: 600,
    BACKGROUND_COLOR: '#70C5CE'
  },
  PLAYER: {
    WIDTH: 34,
    HEIGHT: 24,
    INITIAL_X: 100,
    INITIAL_Y: 300,
    GRAVITY: 0.6,
    JUMP_STRENGTH: -12,
    MAX_FALL_SPEED: 10
  },
  PIPES: {
    WIDTH: 80,
    GAP_HEIGHT: 200,
    SPEED: 3,
    SPAWN_DISTANCE: 300,
    MIN_HEIGHT: 50,
    MAX_HEIGHT: 400
  },
  GAME: {
    TARGET_FPS: 60,
    POINTS_PER_PIPE: 1
  }
} as const;

export const GAME_STATES = {
  MENU: 'menu',
  PLAYING: 'playing',
  PAUSED: 'paused',
  GAME_OVER: 'game-over'
} as const;

export const INPUT_KEYS = {
  SPACE: ' ',
  ENTER: 'Enter',
  ESCAPE: 'Escape',
  P: 'p',
  R: 'r'
} as const;

export const AUDIO_SOUNDS = {
  JUMP: 'jump',
  SCORE: 'score',
  HIT: 'hit',
  BACKGROUND_MUSIC: 'background'
} as const;
