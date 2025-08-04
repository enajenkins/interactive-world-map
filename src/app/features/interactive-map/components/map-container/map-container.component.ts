import { Component, OnInit, OnDestroy } from '@angular/core';
// import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs'; // Subscription to manage observables

import { MapDisplayComponent } from '../map-display/map-display.component';
import { CountryInformationComponent } from '../country-information/country-information.component';
import { CountryDataService, CountrySelectionService } from '../../services';
import { Country, CountrySelection } from '../../models';
// import { CountrySelection } from '../../models';

@Component({
  standalone: true,
  selector: 'app-map-container',
  imports: [CommonModule, MapDisplayComponent, CountryInformationComponent],
  templateUrl: './map-container.component.html',
  styleUrls: ['./map-container.component.scss']
})

// MapContainerComponent is the main container for the interactive map feature
// It handles the selection of countries and retrieves their data from the service
// It also manages the loading state and passes the selected country data to the country information component
export class MapContainerComponent implements OnInit, OnDestroy {
  selectedCountryData: Country | null = null;
  isLoading = false;
  private subscription: Subscription = new Subscription();

  // This allows the component to fetch country data and manage country selection
  // The services are used to interact with the backend API and manage the state of selected countries
  constructor( 
    private countryService: CountryDataService,
    private countrySelectionService: CountrySelectionService
  ) {}
  
  // ngOnInit() is a lifecycle hook that is called after the component has been initialized
  // It subscribes to the selectedCountry$ observable from the countrySelectionService
  // When a country is selected, it calls onCountrySelected to fetch the country data
  // This allows the component to reactively update when a country is selected
  ngOnInit() {
    this.subscription.add(
      this.countrySelectionService.selectedCountry$.subscribe(country => {
        if (country) {
          this.onCountrySelected(country);
        }
      })
    );
  } 

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  // Pull country data from service when a country is selected
  // This method is called when a country is selected from the map display component
  // It fetches the country data and updates the selectedCountryData property
  // This will trigger the country information component to update its display
  private onCountrySelected(country: CountrySelection) {
    // Start loading spinner
    this.isLoading = true;

    this.countryService.getCountryData(country.code, country.name).subscribe({
      next: (countryData) => { // Handle successful data fetch
        this.selectedCountryData = countryData;
        this.isLoading = false; // Stop loading spinner
      },
      error: (error) => { // Error handling for failed data fetch
        console.error('Error fetching country data:', error);
        this.isLoading = false; // Stop loading spinner on error
      }
    });
  }


}

