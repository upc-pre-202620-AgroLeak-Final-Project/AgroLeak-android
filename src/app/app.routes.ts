import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./iam/presentation/pages/login-page.component').then(m => m.LoginPageComponent) },
  { path: 'register', loadComponent: () => import('./iam/presentation/pages/register-page.component').then(m => m.RegisterPageComponent) },
  {
    path: 'app',
    canActivate: [authGuard],
    loadComponent: () => import('./core/layout/tabs-shell.component').then(m => m.TabsShellComponent),
    children: [
      { path: 'home', loadComponent: () => import('./analytics/presentation/pages/home-page.component').then(m => m.HomePageComponent) },
      { path: 'farms', loadComponent: () => import('./farm/presentation/pages/farms-page.component').then(m => m.FarmsPageComponent) },
      { path: 'monitoring', loadComponent: () => import('./monitoring/presentation/pages/monitoring-page.component').then(m => m.MonitoringPageComponent) },
      { path: 'alerts', loadComponent: () => import('./alerts/presentation/pages/alerts-page.component').then(m => m.AlertsPageComponent) },
      { path: 'irrigation', loadComponent: () => import('./irrigation/presentation/pages/irrigation-page.component').then(m => m.IrrigationPageComponent) },
      { path: 'pests', loadComponent: () => import('./pests/presentation/pages/pests-page.component').then(m => m.PestsPageComponent) },
      { path: 'pests/capture', loadComponent: () => import('./pests/presentation/pages/pest-capture-page.component').then(m => m.PestCapturePageComponent) },
      { path: 'devices', loadComponent: () => import('./devices/presentation/pages/devices-page.component').then(m => m.DevicesPageComponent) },
      { path: 'profile', loadComponent: () => import('./iam/presentation/pages/profile-page.component').then(m => m.ProfilePageComponent) },
      { path: '', pathMatch: 'full', redirectTo: 'home' }
    ]
  },
  { path: '', pathMatch: 'full', redirectTo: 'app/home' },
  { path: '**', redirectTo: 'app/home' }
];
