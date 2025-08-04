import { Injectable } from '@angular/core'; // Tells Angular this class can be injected as a dependency
// import { Subject, Observable } from 'rxjs';

// State Managenwemt: BehaviorSubject is both an Observable (can be subscribed to) and Observer (emits values) 
import { BehaviorSubject, Observable } from 'rxjs';
import { CountrySelection } from '../models';

@Injectable({
  providedIn: 'root'
})

// This service handles the selection of a country in the interactive map.
// BehaviorSubject holds the currently selected country,
// allowing components to subscribe and react to changes in selection.
export class CountrySelectionService {
  // Private BehaviorSubject for internal state management
  private selectedCountrySubject = new BehaviorSubject<CountrySelection | null>(null);

  // Public Observable so external components can subscribe to this
  selectedCountry$: Observable<CountrySelection | null> = this.selectedCountrySubject.asObservable();

  // Method for updating the state with a new country selection 
  selectCountry(country: CountrySelection): void {
    this.selectedCountrySubject.next(country);
  }

  // Method for clearing the current selection, setting it to null
  clearSelection(): void {
    this.selectedCountrySubject.next(null);
  }
}
