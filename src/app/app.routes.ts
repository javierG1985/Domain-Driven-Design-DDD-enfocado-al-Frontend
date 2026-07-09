import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent, // El Layout de Core sigue envolviendo la estructura
    children: [
      {
        path: '',
        redirectTo: 'users',
        pathMatch: 'full'
      },
      {
        path: 'users',
        // ¡LA MAGIA DE EXPERTO!: Usamos loadChildren en lugar de loadComponent
        loadChildren: () => import('./features/users/users.routes').then(m => m.USERS_ROUTES)
      }
      // Si mañana creas la feature 'productos', solo agregas una línea:
      // { path: 'products', loadChildren: () => import('./features/products/products.routes').then(m => m.PRODUCTS_ROUTES) }
    ]
  }
];