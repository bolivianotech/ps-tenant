import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path:'',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path:'login',
    loadComponent: () => import('./pages/login/login').then(c => c.Login),
  },
  {
    path:'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard').then(c => c.Dashboard),
  },
  {
    path: "*",
    redirectTo: 'login',
  }
];
