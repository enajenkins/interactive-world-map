/** Map Component - This is the main component

  Information on Standalone Components:
    1. Because it's a Standalone Component, you have to explicitly import CommonModule to access Angular’s core directives
    2. Declare the component as standalone. This makes it useable in functional routing
    3. Define the HTML tag you want to use to include the component in the UI <app-map></app-map>
    4. Standalone Components manage their own dependencies via the imports: [] array, define any modules or components this component requires here.
    5. Link to the HTML UI layout template this component will use
    6. Make sure the style key is plural and the value to an array

    - EJIO
*/

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CountrySelectionService } from '../../services';
import { TooltipService, CountryUtilsService } from '../../services';

@Component({
  standalone: true,
  selector: 'app-map-display',
  imports: [CommonModule],
  templateUrl: './map-display.component.html',
  styleUrls: ['./map-display.component.scss']
})

// MapDisplayComponent is responsible for rendering the interactive map
// It handles user interactions (clicking on countries, displaying tooltip)
// Uses the CountrySelectionService to notify other components about the selected country
// Uses the TooltipService to manage tooltip positioning and visibility
export class MapDisplayComponent {
  showTooltip = false;
  tooltipX = 0;
  tooltipY = 0; 
  selectedCountry: { code: string; name: string } | null = null;

  // The constructor injects the CountrySelectionService to notify about country selections
  // and the TooltipService to manage tooltip positioning
  // The CountryUtilsService can be used for any utility functions related to countries
  constructor(
    private countrySelectionService: CountrySelectionService,
    private tooltipService: TooltipService
    // private countryUtils: CountryUtilsService
  ) {}
  
  // onCountryClick is called when a country is clicked on the map
  // It receives the country code and name, and the mouse event...
  // adds an active class to the clicked country for styling purposes...
  // calculates the tooltip position using the TooltipService and shows the tooltip...
  // Finally, it notifies the CountrySelectionService about the selected country
  onCountryClick(countryCode: string, countryName: string, event: Event): void {
    
    // Remove active class from previously selected country
    const previousActive = document.querySelector('.country-active');
    if (previousActive) {
      previousActive.classList.remove('country-active');
    }

    // Add active class to clicked country
    const clickedElement = event.target as HTMLElement;
    let targetElement: HTMLElement | null = null;

    if (clickedElement) {
      // First, check if the clicked element is inside a country group
      const countryGroup = clickedElement.closest('g.country-group') as HTMLElement;

      if (countryGroup) {
        // If there is a parent country group, use that as the target
        targetElement = countryGroup;
        countryGroup.classList.add('country-active');
      } else if (clickedElement.tagName === 'path' && clickedElement.id) {
        // If it's a standalone path with an ID (not in a group), use the path itself
        targetElement = clickedElement;
        clickedElement.classList.add('country-active');
      } else if (clickedElement.tagName === 'g' && clickedElement.id) {
        // If it's a group element directly clicked
        targetElement = clickedElement;
        clickedElement.classList.add('country-active');
      }

    }
    
    // TypeScript "Type Assertion or Type Casting":
    // Cast the 'event' parameter specifically as a 'MouseEvent'
    // This allows access mouse-specific properties like x and y coordinates for tooltip positioning
    const mouseEvent = event as MouseEvent; 
    
    // Show tooltip
    this.showTooltip = true;
    this.selectedCountry = { code: countryCode, name: countryName };
    
    // Use tooltip service for positioning
    const position = this.tooltipService.calculatePosition(mouseEvent);
    this.tooltipX = position.x;
    this.tooltipY = position.y; 
    
    // Notify selection service
    this.countrySelectionService.selectCountry({ code: countryCode, name: countryName });
  }

  // hideTooltip is called to hide the tooltip when the user clicks outside of a country
    hideTooltip(): void {
    this.showTooltip = false;
    this.selectedCountry = null;
    
    // Remove active state when hiding tooltip
    const activeElement = document.querySelector('.country-active');
    if (activeElement) {
      activeElement.classList.remove('country-active');
    }
  }

  // CREATE A PROPER SERVICE AND MOVE TO SERVICES
  getFlagUrl(countryCode: string): string {
    return `https://flagcdn.com/${countryCode.toLowerCase()}.svg`;
  }
}
