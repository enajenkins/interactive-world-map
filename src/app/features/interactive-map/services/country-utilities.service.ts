import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

// CountryUtilsService provides utility methods for country data transformations 
// like formatting population, area, and generating flag URLs.
// This service can be injected into components or other services via the constructor 
// CODE CLEANUP: REPLACE INLINE TRANSFORMATION METHODS WITH THIS SERVICE 
// AND ADD MORE UTILITIES AS NEEDED
export class CountryUtilsService {
  
  getFlagUrl(countryCode: string): string {
    return `https://flagcdn.com/${countryCode.toLowerCase()}.svg`;
  }

  // TODO: Format population number with commas for better readability 
  // and add "people" or other descriptive text if needed
  formatPopulation(population: number): string {
    return population.toLocaleString();
  }
  
  // TODO: Format area in square kilometers with commas for better readability
  formatArea(area: number): string {
    return `${area.toLocaleString()} km²`;
  }
  
  getCountryDisplayName(countryData: any): string {
    return countryData.name || countryData.countryName || 'Unknown';
  }
}