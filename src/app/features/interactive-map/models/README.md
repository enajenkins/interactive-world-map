# Interactive Map Models & Interfaces

The `models` directory contains TypeScript interfaces, types, and data models that provide type safety, data validation, and consistent data structures throughout the `Interactive World Map` application.

## Features

- **Strict TypeScript Interfaces**: Type definitions for all data structures
- **Hierarchical Models**: Nested data structures for complex information
- **API Response Mapping**: Direct mapping from external API responses
- **State Management Models**: Interfaces for application state management
- **Multi-API Support**: Models for different external data sources (GeoNames, World Bank)
- **Transformation Support**: Interfaces for data transformation 
- **Observable Support**: RxJS-compatible model definitions


## Some Important Patterns

**Learning Resources referenced for patterns used**
* TypeScript Interfaces: https://www.typescriptlang.org/docs/handbook/2/objects.html
* TypeScript Advanced Types: https://www.typescriptlang.org/docs/handbook/2/types-from-types.html
* TypeScript Generics: https://www.typescriptlang.org/docs/handbook/2/generics.html
* Angular Type Safety: https://angular.dev/guide/typescript-configuration
* Data Modeling Best Practices: https://angular.dev/guide/rx-library

---

### Interface Definition Pattern Reference Example

```ts
  // Data model structure
  export interface Country {
    code: string;
    name: string;
    capital?: string;
    region?: string;
    incomeLevel?: string;
  }
```

### API Response Pattern Reference Example

```ts
  // Data model structure for raw data coming from API - follows API structure
  export interface CountryApiData {
    /** GeoNames API response data */
    geoNames: {
      population?: string;
      areaInSqKm?: string;
      capital?: string;
    };
    
    /** World Bank API response data */
    worldBank: {
      region?: { value: string };
      incomeLevel?: { value: string };
      capitalCity?: string;
    };
  }
```

### Type Safety Validation Pattern Reference Example
(ADD WHEN BUILDING INTO APP)

### Error Handling Pattern Reference Example
(ADD WHEN BUILDING INTO APP)
