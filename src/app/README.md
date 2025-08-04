# App Module (Root Component)

The App component acts as the top level container and structural backbone of the `Interactive World Map`, by providing the application shell, managing global styling, housing the router outlet, and serving as the parent component for the entire component tree. It brings together the bootstrapping processes from `main.ts` with the rest of the feature-based architecture, recieves dependency injection configuration, HTTP client setup, and routing providers from `app.config.ts`, and recieves the navigation structure that lazy-loads the interactive map from `app.routes.ts`. 

## Key Architectural Goals

- **Standalone Components**: Eliminate the need for NgModules and simplify the architecture by allowing components to declare their own dependencies 
- **Feature-Based Structure**: Codebase is organized by features rather than file types for better scalability and easier maintenence
- **Service-Oriented Architecture**: Separation of concerns
- **Reactive Programming**: RxJS observables for state management to handle complex event sequences like many user clicks 
- **TypeScript Strict Mode**: Enhanced type safety to catch runtime errors and enhance code quality


### Application Structure

```
src/app/
├── app.component.ts              # Root application component
├── app.config.ts                 # Application configuration
├── app.routes.ts                 # Routing configuration
├── features/                     # Feature modules
│   └── interactive-map/          # Map feature module
└── README.md                     # Development notes
```
### Feature Components Structure

```
features/interactive-map/components/
├── map-container/                # Smart container component
├── map-display/                  # Interactive map presentation
└── country-information/          # Data display component
```

### Service Structure

```
services/
├── country-data.service.ts       # API integration
├── country-selection.service.ts  # State management
├── country-tooltip.service.ts    # UI feature
└── country-utilities.service.ts  # Data utilities
```

### Root Application Files

#### `app.component.ts` - Root Component

Responsibilities:
  - Serves as application entry point
  - Provides application shell

#### `app.config.ts` - Application Configuration

Responsibilities:
  - Configures dependencies
  - Sets up routing
  - Configures HTTP client
  - Provides global services

#### `app.routes.ts` - Routing Configuration

Responsibilities:
  - Defines application routes
  - Configures navigation
  - Provides default and fallback routes

---

## Angular Patterns Used in the App 

**Learning Resources referenced for patterns used**
  * Component Lifecycle: https://angular.dev/guide/components/lifecycle
  * Understanding Dependency Injection: https://angular.dev/guide/di/dependency-injection
  * TypeScript Classes: https://www.typescriptlang.org/docs/handbook/2/classes.html
  * TypeScript Generics: https://www.typescriptlang.org/docs/handbook/2/generics.html
  * RxJS Observables: https://rxjs.dev/guide/operators

### Class Structure Reference Examples

``` ts
  // Basic Empty Class
  export class CountryInformationComponent {
    // Empty class body - minimal structure
  }

  // Class with Properties
  export class CountryInformationComponent {
    // Properties (instance variables)
    country: Country | null = null;
    isVisible = true;
    title = 'Country Information';
  }


  // Class with Constructor
  export class CountryInformationComponent {
    constructor(
      private dataService: CountryDataService,
      private router: Router
    ) {
      // Constructor logic here
      console.log('Component created');
    }
  }


  // Class with Methods
  export class CountryInformationComponent {
    country: Country | null = null;
    
    // Methods (instance functions)
    showCountryDetails(): void {
      if (this.country) {
        console.log(`Showing details for ${this.country.name}`);
      }
    }
    
    hideCountryDetails(): void {
      this.country = null;
    }
    
    private formatCurrency(code: string): string {
      return `Currency: ${code}`;
    }
  }

  // Angular Lifecycle Integration
  // Component with Lifecycle Hooks

  export class CountryInformationComponent implements OnInit, OnDestroy {
    @Input() country: Country | null = null;
    
    // Lifecycle method - runs after component initialization
    ngOnInit(): void {
      console.log('Component initialized');
    }
    
    // Lifecycle method - runs before component destruction
    ngOnDestroy(): void {
      console.log('Component destroyed');
    }
  }

  // Component Definition
  // The @Component decorator + export class pattern creates an Angular component
  @Component({...})           // ← Tells Angular "this is a component"
  export class MyComponent {} // ← Defines the component's behavior

  // Dependency Injection
  export class CountryInformationComponent {
    constructor(
      private countryService: CountryDataService // ← Angular injects this service
    ) {}
  }

  // Template Binding
  export class CountryInformationComponent {
    country: Country | null = null; // ← Available in template as {{ country?.name }}
    
    updateCountry(newCountry: Country): void { // ← Can be called from template
      this.country = newCountry;
    }
  }

  // Angular Component Class
  export class CountryInformationComponent implements OnInit {
    @Input() data: any;
    
    ngOnInit() { /* lifecycle hook */ }
  }

  // Angular Service Class
  export class CountryDataService {
    constructor(private http: HttpClient) {}
    
    getData(): Observable<any> { /* service method */ }
  }

  // TypeScript Interface
  export interface Country {
    code: string;
    name: string;
  }
```




