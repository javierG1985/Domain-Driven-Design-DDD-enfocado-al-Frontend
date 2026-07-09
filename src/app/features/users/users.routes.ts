import { Routes } from '@angular/router';

// Exportamos una constante con las rutas exclusivas de esta feature
export const USERS_ROUTES: Routes = [
  {
    path: '', // Este '' representa la ruta raíz de la feature (ej. /users)
    loadComponent: () => import('./pages/user-list/user-list.component').then(m => m.UserListComponent)
  },
  {
    path: ':id', // Si mañana creas un detalle del usuario (ej. /users/5)
    loadComponent: () => import('./pages/user-list/user-list.component').then(m => m.UserListComponent) 
    // (Aquí pondrías tu UserDetailComponent cuando lo crees)
  }
];