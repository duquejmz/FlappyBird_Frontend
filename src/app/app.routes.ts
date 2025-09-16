import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./presentation/components/game-ui/start-screen/start-screen.component').then(m => m.StartScreenComponent)
  },
  {
    path: 'game',
    loadComponent: () => import('./presentation/pages/game/game.component').then(m => m.GameComponent)
  },
  {
    path: 'leaderboard',
    loadComponent: () => import('./presentation/pages/leaderboard/leaderboard.component').then(m => m.LeaderboardComponent)
  },
  {
    path: '**',
    redirectTo: '/'
  }
];
