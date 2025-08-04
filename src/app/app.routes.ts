/*
  Purpose: Main application routing configuration
  Usage: Imported in app.config.ts and provided to Angular router via provideRouter()
  Content: Sets up lazy loading for the interactive map feature
*/

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/interactive-map').then(m => m.INTERACTIVE_MAP_ROUTES),
    title: 'World Map'
  }
];