import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/menu',
    pathMatch: 'full'
  },
  {
    path: 'menu',
    loadComponent: () => import('./presentation/pages/menu/menu.component').then(m => m.MenuComponent)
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
    path: 'settings',
    loadComponent: () => import('./presentation/pages/settings/settings.component').then(m => m.SettingsComponent)
  },
  {
    path: 'game-over',
    loadComponent: () => import('./presentation/pages/game-over/game-over.component').then(m => m.GameOverComponent)
  },
  {
    path: '**',
    redirectTo: '/menu'
  }
];
