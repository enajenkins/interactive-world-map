/* Service to Pull Country Data from APIs using Angular's HttpClient

  1. The @Injectable({ providedIn: 'root' }) decorator registers CountryDataService as a singleton service app-wide.
  2. HttpClient lets you make web requests to APIs.
  3. getWorldBankData() fetches general economic and location data.
  4. getGeoNamesData() can give you capital city, population, and geographic details.
  5. getCombinedCountryData() merges both requests.

  More Detail:

  CountryDataService is a singleton service which means that there is only one instance of it in the entire app and it is globally accessible (providedIn: 'root') - so any component, module, or other service that injects (via the constructor) it will always get the same instance and it doesn't have to be registered in any modules. 
  The benefits include:
    * Global State Management
    * Shared Logic
    * Resource Management
  
  Constructor: a class method automatically called when an instance of a class is created that initializes the instance's properties and sets up any initial state it needs. Here it is being usaed to inject dependencies.

  Private: a TS access modifier that restricts access to the declared property (http) to this specific class; and when used as a constructor parameter, assigns an object (HttpClient) to the declared property

  HttpClient is a service that is built into Angular and streamlines HTTP requests (GET, POST, PUT, DELETE, etc.) to backend APIs. It can handle request/response interception, error handling, and uses RxJS observables for asynchronous operations. 

  Observable: a core feature of the RxJS library used for handling asynchronous operations and data streams. An Observable represents a stream of values or events that can be observed over time. They can can emit multiple values over time but the data stream doesn't start until until someone explicitly requests it. Observable<any> is a type annotation wildcard that tells TS to bybass type checking if you don't know the shape of the data.

  .pipe(): filters the asynchronous data streamed in (Observable) by the HttpClient.get() method BEFORE the user subscribes to it. This is where you can chain various operators like map() to modify te data before getting it

  -EJIO 

  * Helpful Learning Resources (NOTES ARE NOT DIRECT QUOTES):
    - https://v17.angular.io/guide/observables
    - https://angular.io/guide/http
    - https://angular.io/api/common/http/HttpClient
    - https://rxjs.dev/guide/overview
    - https://rxjs.dev/api/index/class/Observable
*/

// CLEAN UP CODE AND NOTES

import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http"; // REVISIT. isn't this deprecated in favor of provider?
import { Observable, forkJoin, map } from "rxjs";
import { CountryApiData, Country } from '../models';
import { CountryUtilsService } from './country-utilities.service'; // Import utility service for country data transformations

@Injectable({ // 1.
  providedIn: 'root',
})

// CountryDataService is responsible for fetching country data from external APIs
// using HttpClient to make requests to the GeoNames and World Bank APIs
// The service then combines data from both APIs into a structured Country model
export class CountryDataService { //  
  private geoNamesApiUrl = 'https://secure.geonames.org/searchJSON';
  private worldBankApiUrl = 'https://api.worldbank.org/v2/country';
  private geoNamesUsername = 'enajenkins';

  constructor (
    private http: HttpClient, // 2. DEPRECATED?????
    private countryUtils: CountryUtilsService
  ) {} // REVISIT

 
  // getWorldBankData() fetches data from the World Bank API for the current country code
  // and returns an Observable that emits the response data 
  // The response is expected to be an array, so acces the item that contains the data needed
  private getWorldBankData(countryCode: string): Observable<any> { // 3.
    const url = `${this.worldBankApiUrl}/${countryCode.toLowerCase()}?format=json`;
    console.log('World Bank API URL:', url); // Debugging line to check the URL
    return this.http.get(url).pipe( 
      map((response: any) => response && response[1] ? response[1][0] : {}) 
    );
  }

  // private getGeoNamesData(countryName: string): Observable<any> {
  //   const params = {
  //     q: countryName,
  //     maxRows: '1',
  //     username: this.geoNamesUsername,
  //     type: 'json'
  //   };
  //   console.log('GeoNames API URL:', this.geoNamesApiUrl, 'Params:', params); // Debugging line to check the URL and parameters
  //   return this.http.get(this.geoNamesApiUrl, { params });
  // }

private getGeoNamesData(countryCode: string): Observable<any> { // 4.
  // Use countryInfoJSON endpoint instead of searchJSON
  // TEST: https://secure.geonames.org/countryInfoJSON?country=US&username=enajenkins
  const url = `https://secure.geonames.org/countryInfoJSON?country=${countryCode.toUpperCase()}&username=${this.geoNamesUsername}`; // CODE CLEANUP: move this to geoNamesApiUrl and refactor to use it
  
  console.log('GeoNames Country Info URL:', url); // Debugging line to check the URL
  
  // Return the observable from the HTTP GET request
  // The response is expected to be an object with a 'geonames' property that is an array
  // We return the first item in the array or an empty object if no data is found
  return this.http.get(url).pipe(
    map((response: any) => {
      console.log('GeoNames countryInfo response:', response);
      if (response && response.geonames && response.geonames.length > 0) {
        return response.geonames[0]; // Return the country data directly
      }
      return {};
    })
  );
}



  // This method transforms the API data into a structured Country model
  // It extracts the relevant fields from the API response and returns a Country object
  // Additional transformations or data formatting can be added here as needed
  // Used by: MapContainerComponent, CountryInformationComponent
  // CODE CLEANUP: STREAMLINE API CALLS AND DATA PATHS
  transformToCountryModel(apiData: CountryApiData, countryCode: string, countryName: string): Country {
    return {
      code: countryCode,
      name: countryName,
      capital: apiData.worldBank?.capitalCity || 'N/A',
      region: apiData.worldBank?.region?.value || 'N/A',
      incomeLevel: apiData.worldBank?.incomeLevel?.value || 'N/A',
      // population: apiData.geoNames?.geonames?.[0]?.population || 0,
      // area: apiData.geoNames?.geonames?.[0]?.areaInSqKm || 0,
      // currencyCode: apiData.geoNames?.geonames?.[0]?.currencyCode || 'N/A',
      currencyName: apiData.geoNames?.currencyName || 'N/A',
      // languages: apiData.geoNames?.geonames?.[0]?.languages || 'N/A',
      // latitude: apiData.geoNames?.geonames?.[0]?.lat || 0,
      // longitude: apiData.geoNames?.geonames?.[0]?.lng || 0,
      population: apiData.geoNames?.population || 0,
      area: apiData.geoNames?.areaInSqKm || 0,
      currencyCode: apiData.geoNames?.currencyCode || 'N/A',
      languages: apiData.geoNames?.languages || 'N/A',
      latitude: apiData.geoNames?.lat || apiData.worldBank?.latitude || 0,  
      longitude: apiData.geoNames?.lng || apiData.worldBank?.longitude || 0, 
      // currency: apiData.worldBank?.currencyUnit || 'N/A',
      flagUrl: this.countryUtils.getFlagUrl(countryCode)
    };
  }



  // This method combines the data from both APIs and returns a structured object
  // It uses forkJoin to wait for both API calls to complete before returning the combined data
  getCombinedCountryData(countryCode: string, countryName: string): Observable<CountryApiData> {
    const geoNamesData = this.getGeoNamesData(countryCode);
    const worldBankData = this.getWorldBankData(countryCode);
    // console.log('Fetching getCombinedCountryData:', geoNamesData, 'with code:', worldBankData); // Debugging line to check the parameters
  
  return forkJoin({ // 
    geoNames: geoNamesData,
    worldBank: worldBankData
  }).pipe(
    map((result: any) => {
      console.log('Combined API result:', result); // Debug
      
      // Transform to match CountryApiData interface
      return {
        geoNames: result.geoNames, 
        worldBank: result.worldBank
      } as CountryApiData;
    })
  );
  }



  
    // Enhanced method that returns transformed data
  getCountryData(countryCode: string, countryName: string): Observable<Country> {
    return this.getCombinedCountryData(countryCode, countryName).pipe(
      map(apiData => this.transformToCountryModel(apiData, countryCode, countryName))
    );
  }
}



