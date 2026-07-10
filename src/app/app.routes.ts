import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./login/login').then(m => m.Login)
    },
    {
        path: 'dashboard',
        loadComponent: () =>
            import('./dashboard/dashboard').then(m => m.Dashboard)
        // ← Enlève canActivate pour l'instant
    },
    {
        path: 'register',
        loadComponent: () =>
            import('./register/register').then(m => m.Register)
    }
];