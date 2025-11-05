import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'tutorials', pathMatch: 'full' },
  {
    path: 'tutorials',
    loadComponent: () =>
      import('./components/tutorials-list/tutorials-list').then(m => m.TutorialsList)
  },
  {
    path: 'tutorials/:id',
    loadComponent: () =>
      import('./components/tutorial-details/tutorial-details').then(m => m.TutorialDetails)
  },
  {
    path: 'add',
    loadComponent: () =>
      import('./components/add-tutorial/add-tutorial').then(m => m.AddTutorial)
  },
  { path: '**', redirectTo: 'tutorials' }
];
