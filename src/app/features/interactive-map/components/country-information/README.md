# Country Information Component

The `CountryInformationComponent` is a presentation component responsible for displaying country information in the side panel of the interactive map. The component recieves data from the `CountryDataService` (which pulls data from at least two APIs) via the Input() properties.
    [**GeoNames**](https://www.geonames.org/export/web-services.html) and 
    [**Worldbank**](https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures)


## Features

### **Data Display Features**
- **Comprehensive Information**: Displays several data points per country with the ability to show more
- **Multi-Source Data**: Aggregates data from GeoNames, World Bank, and other APIs
- **Formatted Display**: Human-readable number and text formatting
- **Fallback Values**: Displays "N/A", 0, or appropriate messages for missing data

### **User Interface Features**
- **Clean Layout**: Organized information sections with clear hierarchy
- **Flag Display**: Dynamic country flag image
- **Loading States (WILL ADD)**: Handles loading and empty states gracefully

### **Accessibility Features (WILL ADD)**
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Keyboard Navigation**: Full keyboard accessibility
- **High Contrast**: Readable color schemes and contrast ratios
- **Alternative Text**: Descriptive alt text for images
- **Semantic Structure**: Proper heading hierarchy and landmarks

### **Reliability Features**
- **Type Safety**: Full TypeScript integration with strict typing
- **Error Boundaries (REVIEW)**: Safe property access with null checking
- **Graceful Degradation**: Functions with partial or missing data
- **Input Validation**: Validates incoming data structure

## Some Important Patterns 

**Learning Resources referenced for patterns used**
  * Component Lifecycle: https://angular.dev/guide/components/lifecycle
  * Understanding Dependency Injection: https://angular.dev/guide/di/dependency-injection
  * TypeScript Classes: https://www.typescriptlang.org/docs/handbook/2/classes.html
  * TypeScript Generics: https://www.typescriptlang.org/docs/handbook/2/generics.html
  * RxJS Observables: https://rxjs.dev/guide/operators

---

### Component Decorator Reference Example

```ts
  @Component({
    standalone: true,                                    // Self-contained component
    selector: 'app-country-information',                 // HTML selector
    imports: [CommonModule],                            // Angular common directives
    templateUrl: './country-information.component.html', // Template file
    styleUrls: ['./country-information.component.scss'] // Component styles
  })
```

### Class Structure Reference Example

```ts
  export class CountryInformationComponent {
    // Input Properties
    @Input() country: Country | null = null;
    
    // Computed Properties (Getters)
    get hasBasicInfo(): boolean { /* ... */ }
    get hasDemographicInfo(): boolean { /* ... */ }
    get hasGeographicInfo(): boolean { /* ... */ }
    get hasEconomicInfo(): boolean { /* ... */ }
    
    // Helper Methods
    onImageError(event: Event): void { /* ... */ }
    formatCoordinate(value: number): string { /* ... */ }
  }
```

### Parent Component Logic Reference Example

```ts
// map-container.component.ts
@Component({
  selector: 'app-map-container',
  templateUrl: './map-container.component.html'
})
export class MapContainerComponent {
  selectedCountryData: Country | null = null;
  
  constructor(private countryDataService: CountryDataService) {}
  
  onCountrySelected(selection: CountrySelection) {
    this.loadCountryData(selection);
  }
  
  private loadCountryData(selection: CountrySelection) {
    this.countryDataService.getCountryData(selection.code, selection.name)
      .subscribe(country => {
        this.selectedCountryData = country;
      });
  }
}
```