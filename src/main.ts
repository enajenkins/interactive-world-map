/* Runs the App by Calling the bootstrapApplication() function

  * The main App component should be a standalone root component.
  * app.config.ts will contain routing and any other providers.
  * 
  * bootstrapApplication() sets up and launches the core components necessary for the application to function. This method bootstraps an instance of an Angular application and renders a standalone component as the application's root component. 
  * 
  * -EJIO
*/


import { bootstrapApplication } from '@angular/platform-browser'; // Import the bootstrapApplication function to start the Angular application
import { provideHttpClient } from '@angular/common/http'; // Import Angular's HTTP client for making API requests
import { App } from './app/app';
import { appConfig } from './app/app.config';

// Merge the new provider into the existing app configuration
// This allows the application to use the HTTP client for making requests
// The appConfig object contains the routing and other providers defined in app.config.ts
// The spread operator (...) is used to include all existing providers from appConfig
// This ensures that the HTTP client is added without removing any other configurations
bootstrapApplication(App, {
  ...appConfig, // Spread the existing appConfig to preserve its properties
  providers: [ // Add the HTTP client provider to the application
    provideHttpClient(), // Use Angular's modern HTTP client
    ...(appConfig.providers || []) // Include any existing providers from appConfig
  ]
}).catch((err) => console.error(err));