import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@app/core/layout/main-layout/main-layout.component').then(
        (m) => m.MainLayoutComponent,
      ),
    children: [
      {
        path: '',
        loadComponent: () => import('@app/features/home/home.component').then((m) => m.HomeComponent),
      },
      {
        path: 'sobre',
        loadComponent: () => import('@app/features/sobre/sobre.component').then((m) => m.SobreComponent),
      },
      {
        path: 'projetos/:slug',
        loadComponent: () =>
          import('@app/features/projetos/detail/project-detail.component').then(
            (m) => m.ProjectDetailComponent,
          ),
      },
      {
        path: 'projetos',
        loadComponent: () =>
          import('@app/features/projetos/projetos.component').then((m) => m.ProjetosComponent),
      },
      {
        path: 'aulas',
        loadComponent: () => import('@app/features/aulas/aulas.component').then((m) => m.AulasComponent),
      },
      {
        path: 'contato',
        loadComponent: () =>
          import('@app/features/contato/contato.component').then((m) => m.ContatoComponent),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];