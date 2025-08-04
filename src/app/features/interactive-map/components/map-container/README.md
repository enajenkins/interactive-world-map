# Map Container Component

The `MapContainerComponent` is a smart container component that orchestrates the Interactive World Map feature by managing state, coordinating child components, and handling the data flow between map interactions and country information display. 

## Features

- **Country Selection State**: Manages the currently selected country data
- **Loading State Management (WILL ADD)**: Coordinates loading states for child components
- **Error State Handling**: Manages errors and provides messaging or information
- **Child Component Coordination**: Manages communication between map and information components
- **Service Integration**: Coordinates multiple API services
- **Event Flow Management**: Handles complex event propagation 
- **Lifecycle Coordination**: Manages initialization and cleanup across components
- **Reactive Programming**: Uses Observables to manage state with RxJS
- **Async Data Handling**: Manages asynchronous API operations
- **Data Transformation**: Formats data for child components

## Some Important Patterns 

**Learning Resources referenced for patterns used**
  * Component Lifecycle: https://angular.dev/guide/components/lifecycle
  * Understanding Dependency Injection: https://angular.dev/guide/di/dependency-injection
  * TypeScript Classes: https://www.typescriptlang.org/docs/handbook/2/classes.html
  * TypeScript Generics: https://www.typescriptlang.org/docs/handbook/2/generics.html
  * RxJS Observables: https://rxjs.dev/guide/operators
  * Design Patterns: Angular: https://dev.to/galwhocod3z/design-patterns-angular-34dk
  * Design Patterns in Angular: https://www.geeksforgeeks.org/system-design/design-patterns-in-angular/

### Component Decorator Reference Example
```ts
  @Component({
    standalone: true,                                  // Self-contained component
    selector: 'app-map-container',                     // HTML selector
    imports: [
      CommonModule,                                    // Angular common directives
      MapDisplayComponent,                             // Interactive map (child)
      CountryInformationComponent                      // Information panel (child)
    ],
    templateUrl: './map-container.component.html',     // Layout template
    styleUrls: ['./map-container.component.scss'],     // Component styles
    changeDetection: ChangeDetectionStrategy.OnPush    // Performance optimization
  })
```

### Class Structure Pattern Reference Example (comprehensive)

```ts
export class MapContainerComponent implements OnInit, OnDestroy {
  // State Properties
  selectedCountry$ = new BehaviorSubject<Country | null>(null);
  isLoading$ = new BehaviorSubject<boolean>(false);
  error$ = new BehaviorSubject<string | null>(null);
  
  // UI State
  selectedCountryCode: string | null = null;
  showInformationPanel = false;
  isMobileView = false;
  
  // Private Properties 
  private readonly destroy$ = new Subject<void>();
  private countryCache = new Map<string, Country>();
  private retryCount = 0;
  private readonly maxRetries = 3;
  
  // Dependency Injection
  constructor(
    private countryDataService: CountryDataService,
    private countrySelectionService: CountrySelectionService,
    private breakpointObserver: BreakpointObserver,
    private cdr: ChangeDetectorRef
  ) {}
  
  // Lifecycle Methods
  ngOnInit(): void { /* ... */ }
  ngOnDestroy(): void { /* ... */ }
  
  // Event Handlers
  onCountrySelected(selection: CountrySelection): void { /* ... */ }
  onRetryRequest(): void { /* ... */ }
  onPanelToggle(): void { /* ... */ }
  
  // State Management
  private loadCountryData(selection: CountrySelection): void { /* ... */ }
  private updateSelectedCountry(country: Country): void { /* ... */ }
  private handleError(error: any): void { /* ... */ }
  
  // Utility Methods
  private setupResponsiveObserver(): void { /* ... */ }
  private clearSelection(): void { /* ... */ }
  private getCachedCountry(code: string): Country | null { /* ... */ }
}
```

### **Conditional UI Rendering**
```html
  <div class="countr-details" *ngIf="country">
      <!-- Render Country Detail Content -->
  </div>
  <div *ngIf="!country">
      <p>No country selected</p>
  </div>
```
