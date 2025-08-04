# Other Notes to Possibly Use in READMEs

## Interactive Map Project - File Documentation

### Root Configuration Files

**angular.json**
  * **Purpose:** Angular workspace configuration file
  * **Contains:** Build settings, serve options, test configurations, linting rules, and project structure definitions
  * **Usage:** Used by Angular CLI for build, serve, test, and deploy commands

**package.json**
  * **Purpose:** Node.js project manifest and dependency management
  * **Contains:** Project metadata, scripts, dependencies (runtime and development), and npm configuration
  * **Usage:** Used by npm for installing packages and running scripts

**tsconfig.json**
  * **Purpose:** Root TypeScript compiler configuration
  * **Contains:** Base TypeScript compilation settings shared across the project
  * **Usage:** Provides common TypeScript options inherited by other tsconfig files

**tsconfig.app.json**
  * **Purpose:** TypeScript configuration specific to the Angular application
  * **Contains:** App-specific compilation settings, file inclusions/exclusions
  * **Usage:** Used when building the main application

**tsconfig.spec.json**
  * **Purpose:** TypeScript configuration for test files
  * **Contains:** Test-specific compilation settings and type definitions
  * **Usage:** Used when running unit tests with Jasmine/Karma

**src/main.ts**
  * **Purpose:** Application entry point and bootstrap file
  * **Contains:** Angular app initialization, platform configuration, and root component bootstrap
  * **Usage:** First file executed when the app starts

### Root Configuration Files (ORGANIZE LATER)

**index.html**
  * **Purpose:** Main HTML template and app shell
  * **Contains:** Base HTML structure, meta tags, and root component placeholder
  * **Usage:** Serves as the container for the Angular single-page application

**src/app/app.component.ts**
  * **Purpose:** Root Angular component class
  * **Contains:** Main component logic, properties, and lifecycle methods
  * **Usage:** Top-level component that hosts the entire application

**app.component.html**
  * **Purpose:** Root component template
  * **Contains:** HTML structure and router outlet for the main application layout
  * **Usage:** Defines the visual structure of the root component

**app.component.scss**
  * **Purpose:** Root component styles
  * **Contains:** Global and root-level CSS/SCSS styling rules
  * **Usage:** Styles the main application layout and provides global styles

**app.routes.ts**
  * **Purpose:** Application routing configuration
  * **Contains:** Route definitions, path mappings, and navigation rules
  * **Usage:** Defines how URLs map to components and enables navigation

**src/app/features/interactive-map/interactive-map.routes.ts**
  * **Purpose:** Feature-specific routing configuration
  * **Contains:** Routes specific to the interactive map feature module
  * **Usage:** Modular routing for the map functionality

**index.ts**
  * **Purpose:** Barrel export file for the feature module
  * **Contains:** Re-exports of components, services, and models for clean imports
  * **Usage:** Simplifies imports and provides a clean public API

**src/app/features/interactive-map/components/map-container/map-container.component.ts**
  * **Purpose:** Main container component orchestrating the map feature
  * **Contains:** Layout logic, service coordination, and data management between child components
  * **Usage:** Hosts and coordinates MapDisplay and CountryInformation components

**map-container.component.html**
  * **Purpose:** Container component template
  * **Contains:** Layout structure with map display and country information panels
  * **Usage:** Defines the visual layout and component composition

**map-container.component.scss**
  * **Purpose:** Container component styles
  * **Contains:** Layout styling, responsive design, and component positioning
  * **Usage:** Styles the main layout and ensures proper component arrangement

**map-container.component.spec.ts**
  * **Purpose:** Unit tests for the container component
  * **Contains:** Test cases, mocks, and component behavior verification
  * **Usage:** Ensures component functionality and prevents regressions

**map-display/map-display.component.ts**
  * **Purpose:** Interactive SVG map component
  * **Contains:** SVG map event handling, country selection logic, tooltip management, and user interaction
  * **Usage:** Handles all map interactions and communicates selections to parent components

**map-display.component.html**
  * **Purpose:** SVG map template
  * **Contains:** Complete SVG world map with clickable country paths and tooltip display
  * **Usage:** Renders the interactive map and provides visual feedback

**map-display.component.scss**
  * **Purpose:** Map display styles
  * **Contains:** SVG styling, hover effects, active states, and tooltip positioning
  * **Usage:** Styles the map, countries, and interactive elements

**map-display.component.spec.ts**
  * **Purpose:** Unit tests for map display component
  * **Contains:** Map interaction tests, event handling verification, and UI behavior tests
  * **Usage:** Ensures map functionality works correctly

**country-information/country-information.component.ts**
  * **Purpose:** Country data display component
  * **Contains:** Logic for displaying country details, handling data updates, and managing loading states
  * **Usage:** Shows detailed information about selected countries

**country-information.component.html**
  * **Purpose:** Country information template
  * **Contains:** HTML structure for displaying country data, flags, and statistics
  * **Usage:** Renders country details in a formatted layout

**country-information.component.scss**
  * **Purpose:** Country information styles
  * **Contains:** Styling for country details, flag display, and information layout
  * **Usage:** Styles the information panel and ensures readable data presentation

**country-information.component.spec.ts**
  * **Purpose:** Unit tests for country information component
  * **Contains:** Data display tests and component behavior verification
  * **Usage:** Ensures country information displays correctly

**src/app/features/interactive-map/services/index.ts**
  * **Purpose:** Service barrel export file
  * **Contains:** Re-exports of all services for clean imports
  * **Usage:** Simplifies service imports throughout the application

**country-data.service.ts**
  * **Purpose:** API integration service for country data
  * **Contains:** HTTP client methods, API calls to World Bank and GeoNames, data transformation logic
  * **Usage:** Fetches and processes country information from external APIs

**country-data.service.spec.ts**
  * **Purpose:** Unit tests for country data service
  * **Contains:** API call tests, data transformation tests, and error handling verification
  * **Usage:** Ensures service reliability and data integrity

**country-selection.service.ts**
  * **Purpose:** State management service for country selection
  * **Contains:** Observable-based state management, country selection tracking, and component communication
  * **Usage:** Manages and broadcasts country selection state across components

**country-selection.service.spec.ts**
  * **Purpose:** Unit tests for country selection service
  * **Contains:** State management tests and service behavior verification
  * **Usage:** Ensures proper state management and component communication

**src/app/features/interactive-map/models/index.ts**
  * **Purpose:** Model barrel export file
  * **Contains:** Re-exports of all interfaces and models
  * **Usage:** Centralizes type definitions for clean imports

**country.interface.ts**
  * **Purpose:** Core country data interface
  * **Contains:** TypeScript interface defining the structure of country objects
  * **Usage:** Provides type safety for country data throughout the application

**country-api-data.model.ts**
  * **Purpose:** API response data model
  * **Contains:** TypeScript interfaces for raw API response structures
  * **Usage:** Types the data received from external APIs before transformation

**country-selection.model.ts**
  * **Purpose:** Country selection data model
  * **Contains:** Interface for country selection events and data
  * **Usage:** Types country selection interactions and state

**src/app/features/interactive-map/assets/maps/world-map.svg**
  * **Purpose:** SVG world map data
  * **Contains:** Vector graphics data with country paths and geographic boundaries
  * **Usage:** Provides the visual map data for the interactive component

**src/assets/**
  * **Purpose:** Global image assets directory
  * **Contains:** Static images used across the application
  * **Usage:** Stores reusable images and graphics

**styles/**
  * **Purpose:** Global stylesheet directory
  * **Contains:** Application-wide CSS/SCSS files and style utilities
  * **Usage:** Provides consistent styling and design system


## User Interface & Styling

### **Visual Components**

#### **SVG Map Elements**
- **Structure:** Nested SVG groups and paths representing countries
- **Interactive Elements:**
  - Individual country paths with click handlers
  - Country groups for multi-part nations
  - Hover effects and active state styling
- **Event Attributes:**
  ```html
  <path id="us" name="United States" 
        (click)="onCountryClick('US', 'United States', $event)"
        class="country-path"/>
  ```

#### **Tooltip System**
- **Dynamic Positioning Algorithm:**
  - Viewport boundary detection
  - Element-relative positioning
  - Automatic position adjustment (right → left → bottom → top)
- **Content Display:**
  - Country name and code
  - Quick access information
- **Styling Features:**
  - CSS transitions for smooth movement
  - Z-index layering for proper display

#### **Information Panel**
- **Layout Sections:**
  - Flag display with error handling
  - Country statistics grid
  - Loading and error states
- **Responsive Design:**
  - Mobile-first approach
  - Flexible grid layout
  - Breakpoint-based styling

---

## Data Flow

### **User Interaction Flow**
1. **User Action:** Click on country in SVG map
2. **Event Capture:** `onCountryClick()` in MapDisplayComponent
3. **Visual Feedback:** Apply active CSS class to country
4. **State Update:** Notify CountrySelectionService
5. **Data Fetching:** MapContainer subscribes and calls CountryDataService
6. **API Calls:** Parallel requests to World Bank and GeoNames APIs
7. **Data Transform:** Merge and format API responses
8. **UI Update:** CountryInformationComponent displays country data

### **API Integration Pattern**
```ts
// Parallel API calls using RxJS
forkJoin({
  geoNames: this.getGeoNamesData(countryCode),
  worldBank: this.getWorldBankData(countryCode)
}).pipe(
  map(this.transformApiData),
  catchError(this.handleApiError)
)
```

### **Error Handling Strategy**
- **Network Errors:** Retry logic with exponential backoff
- **API Errors:** Graceful degradation with partial data
- **User Feedback:** Loading states and error messages
- **Fallback Data:** Default values for missing information

---


## Citation Notes

## SVG World Map
**Source:** Al MacDonald (Original artwork)
**Editor:** Fritz Lekschas
**URL:** https://github.com/flekschas/simple-world-map
**License:** Creative Commons Attribution-ShareAlike 3.0 Unported
**Usage:** SVG path data for world map countries

## Flag Images API
**Source:** Flag CDN
**URL:** https://flagcdn.com/
**Usage:** Country flag images via REST API
**License:** Free for non-commercial use

## API Data Sources
**World Bank API**
**URL:** https://datahelpdesk.worldbank.org/knowledgebase/articles/889392
**Usage:** Country economic and demographic data
**License:** Open Data License

**GeoNames API**
**URL:** https://www.geonames.org/
**Usage:** Geographic and country information
**License:** Creative Commons Attribution 4.0
