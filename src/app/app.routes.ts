import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'item/:id',
    loadComponent: () =>
      import('./pages/item-detail/item-detail.component').then(
        (m) => m.ItemDetailComponent
      ),
  },
  { path: '**', redirectTo: '' },
];
