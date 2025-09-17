import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { routes } from './app.routes';
import { REPOSITORIES_PROVIDERS } from './core/providers/repositories.provider';
import { ScoreService } from './infrastructure/services/score.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),

    // Services
    ScoreService,

    // Backend-aligned repository providers
    ...REPOSITORIES_PROVIDERS
  ]
};
