/* 
  Purpose: Main application component (root component)
  Usage: Imported in main.ts as import { App } from './app/app'
  Content: Contains router outlet and basic app structure
*/


import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet></router-outlet>', // use when loading app into an inline template
  //templateUrl: './app.html',  // use when loading app into an external template file
  styleUrls: ['./app.scss']
})
export class App {
  title = 'Interactive World Map';
}