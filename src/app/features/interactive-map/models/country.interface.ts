/** Typescript Data Model Interface

    This is a type definition that describes how your data should look when it is consumed by your appplication. Defining types helps ensure that the data you work with is consistent, predictable, and safe by "enforcing contracts" and preventing runtime errors due to unexpected data structures or types.

    This kind of file is called an "interface" in TypeScript because it literally defines the interaction boundaries that define how you / your application can safely "interface" or "interact" with the data.

    -EJIO
 */

// Define the required properties for the response object that will return the final, processed country data that gets displayed in the info panel
// Used by: CountryInformationComponent 
export interface Country {
  code: string; // ISO country code (e.g., "US", "FR", "DE")
  name: string; // Country name (e.g., "United States")
  capital: string; 
  region: string;
  incomeLevel: string;
  population: number;
  // currency: string;
  longitude: number; // used for map display
  latitude: number; // used for map display
  flagUrl: string;
  area?: number; // area in square kilometers
  areaInSqKm?: number; // area in square kilometers 
  currencyCode?: string; // currency code (e.g., "USD")
  currencyName?: string; // currency name (e.g., "US Dollar")
  languages?: string; // languages spoken in the country
}

// Define the minimal data required to identify the correct country and comunicate that country's data between components when the user clicks a country on the map
// Used by: CountrySelectionService, MapDisplayComponent
export interface CountrySelection {
  code: string; // ISO country code (e.g., "US", "FR", "DE")
  name: string; // Country name (e.g., "United States")
}

// This is the raw API response data structure that is returned from the GeoNames and World Bank APIs. It gets processed by the CountryDataService to create the final Country object that is used in the application.
// Used by: CountryDataService 
export interface CountryApiData {
  geoNames: { // Geo Names currently returns an [array]
    adminName1?: string;
    population?: number;
    countryCode?: string;
    name?: string;
    area?: number;
    areaInSqKm?: number;
    capitalCity?: string;
    lng?: number;
    lat?: number;
    currencyCode?: string;
    currencyName?: string;
    languages?: string;
  };
  worldBank: { // World Bank returns an {object} 
    region?: { value: string };
    incomeLevel?: { value: string };
    population?: number;
    // currencyUnit?: string;
    capitalCity?: string;
    longitude?: number;
    latitude?: number;
  };
}