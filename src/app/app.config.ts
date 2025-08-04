/* Bootstrapping: Configures the App Environment (routing, error handlers, providers)

    Application Configuration: Sets up core Angular features
    * provideRouter() - Enables client-side routing with defined routes
    * provideBrowserGlobalErrorListeners() - Captures and handles global errors
    * provideZoneChangeDetection() - Optimizes change detection 
    * ApplicationConfig - Defines the provider configuration for bootstrapApplication()

    URL Resolution Process (How the Map Appears at the Root URL)
    1. User visits https://nameOfMyWebsite.com/ (root URL)
    2. Angular router matches the empty path '' in app.routes.ts
    3. Lazy loads the interactive map feature module
    4. Feature router matches its empty path '' in interactive-map.routes.ts
    5. Renders MapContainerComponent
    6. Browser title updates to "Interactive World Map"
      
    Key Things to Note which Make This Work
    - The app-level route uses path: '' to match the root URL. This makes the 'Interactive Map Feature' the default landing page
    - The feature-level route also uses path: '' to match the base of the feature. This makes MapContainerComponent the default within the feature
    - This allows the map to be displayed at the root URL without needing additional paths
    - The feature is lazy loaded, meaning it only loads when the user accesses the root URL
    - This also allows the feature to be moved to any path (e.g., /map, /world) by changing only the app-level route

    (REFINE LATER)

    -EJIO
  */

import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes)
  ]
};
