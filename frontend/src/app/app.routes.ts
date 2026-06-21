import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

// IMPORTANT: more specific/static paths (e.g. 'properties/new') must be
// declared BEFORE parameterized paths (e.g. 'properties/:id'), since
// Angular's router matches routes in array order. Declaring them in the
// wrong order would make '/properties/new' get swallowed by the
// ':id' route with id="new" and never reach the create page.
export const routes: Routes = [
  // Public routes
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
  { path: 'login', loadComponent: () => import('./pages/login/login').then((m) => m.Login) },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
  },

  // Protected routes with static segments — must come before 'properties/:id'
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'properties/new',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/property-create/property-create').then((m) => m.PropertyCreate),
  },
  {
    path: 'properties/:id/edit',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/property-edit/property-edit').then((m) => m.PropertyEdit),
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/profile/profile').then((m) => m.Profile),
  },

  // Public single-property view — declared after 'properties/new' and
  // 'properties/:id/edit' so those more specific paths win the match first.
  {
    path: 'properties/:id',
    loadComponent: () =>
      import('./pages/property-detail/property-detail').then((m) => m.PropertyDetail),
  },

  { path: '**', loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound) },
];
