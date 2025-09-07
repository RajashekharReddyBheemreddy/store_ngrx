import { Routes } from '@angular/router';
import { authenticationGuard } from './components/auth/authentication.guard';
import { unauthenticationGuard } from './components/auth/unauthentication.guard';

export const routes: Routes = [
  //   login route
  {
    path: 'login',
    loadComponent: () =>
      import('./components/auth/login/login.component').then(
        (m) => m.LoginComponent
      ),
    canActivate: [unauthenticationGuard],
  },
  //   register route
  {
    path: 'register',
    loadComponent: () =>
      import('./components/auth/register/register.component').then(
        (m) => m.RegisterComponent
      ),
    canActivate: [unauthenticationGuard],
  },
  //   dashboard route with canactivate
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./components/home/home.component').then((m) => m.HomeComponent),
    canActivate: [authenticationGuard],
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./components/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent
      ),
    canActivate: [authenticationGuard],
  },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard' },
];