/** Routing Configuration for the Interactive Map feature
 * This file defines the routing configuration for the interactive map feature allowing for URLs to map to components within this feature.
 * 
 * Usage Context
 * This route is imported by the main application routing. It provides a separation between the main app navigation and feature-specific routing logic.
*/

import { Routes } from '@angular/router'; // Angular's type definition for route configuration arrays
import { MapContainerComponent } from './components/map-container/map-container.component'; // The main container component that will be displayed when this route is accessed

export const INTERACTIVE_MAP_ROUTES: Routes = [
  {
    path: '', // The empty path enables this feature module to be mounted at any base path (/map, /world, etc.) without needing internal route changes
    component: MapContainerComponent,
    title: 'Interactive World Map' // Browser Display: Users will see "Interactive World Map" in their browser tab
  }
];