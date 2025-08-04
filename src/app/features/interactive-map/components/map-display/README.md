# Map Display Component

The `MapDisplayComponent` is a presentation component that renders an interactive SVG world map with clickable countries. This component follows the "dumb component" pattern, focusing on user interaction and visual presentation and no business logic.

## Features

### **Interactive Map Features**
- **SVG World Map**: Scalable vector graphics world map with country boundaries
- **Country Selection**: Click-to-select country functionality with visual feedback
- **Hover Effects**: Interactive hover states for enhanced user experience
- **Active States**: Visual highlighting of selected countries

### **User Interaction Features**
- **Click Handling**: Processes mouse click events on country paths
- **Hover Detection**: Detects mouse hover for tooltip display
- **Touch Support**: Mobile-friendly touch interactions
- **Keyboard Support**: Accessibility-compliant keyboard navigation
- **Event Prevention**: Prevents unwanted event bubbling and default behaviors

### **Tooltip System**
- **Dynamic Positioning**: Tooltip positioning with viewport detection
- **Country Information**: Displays basic country information on hover
- **Collision Detection**: Prevents tooltips from appearing outside viewport

### **Visual Features**
- **Active State Styling**: Clear visual indication of selected countries
- **Hover Animations**: Smooth transitions for interactive elements
- **Loading States (WILL ADD)**: Visual feedback during map initialization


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
    standalone: true,                                 // Self-contained component
    selector: 'app-map-display',                     // HTML selector
    imports: [CommonModule],                         // Angular common directives
    templateUrl: './map-display.component.html',    // SVG template file
    styleUrls: ['./map-display.component.scss']     // Component styles
  })
```

### Class Structure Pattern Reference Example

  ```ts
  export class MapDisplayComponent implements OnInit, OnDestroy {
    // Input Properties
    @Input() selectedCountryCode: string | null = null; 
    @Input() isLoading: boolean = false;
    @Input() mapData: string = '';
    
    // Output Events
    @Output() countrySelected = new EventEmitter<CountrySelection>();
    @Output() countryHovered = new EventEmitter<CountryHoverEvent>();
    
    // Private Properties
    private readonly destroy$ = new Subject<void>();
    private tooltipTimer: any;
    
    // Constructor
    constructor(private tooltipService: TooltipService) {}
    
    // Lifecycle Methods
    ngOnInit(): void { /* ... */ }
    ngOnDestroy(): void { /* ... */ }
    
    // Event Handlers
    onCountryClick(event: MouseEvent): void { /* ... */ }
    onCountryHover(event: MouseEvent): void { /* ... */ }
    onCountryLeave(event: MouseEvent): void { /* ... */ }
    
    // Helper Methods
    private showTooltip(event: MouseEvent, country: CountryInfo): void { /* ... */ }
    private hideTooltip(): void { /* ... */ }
  }
  ```

### Interface Pattern Reference Examples

```ts
  interface Country {
    code: string;          
    name: string;          
    capital: string;          
    population: number;          
    currency: string;          
  }
```

### Input Reference Example

  `@Input() selectedCountryCode: string | null = null`

  **Purpose**: `Receives` the currently selected country code from parent component to highlight active state.

  ```html
    <app-map-display [selectedCountryCode]="currentSelection?.code"></app-map-display>
  ```

### Output Reference Example

  `@Output() countrySelected = new EventEmitter<CountrySelection>()`

  **Purpose**: `Emits` country selection events when user clicks on a country.

  ```ts
  interface CountrySelection {
      code: string;          
      name: string;          
      capital: string;          
      population: number;          
      currency: string;  
  }
  ```
