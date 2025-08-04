# EJIO Interactive World Map in Angular

## Rubric Reference

<details>
  <summary>Click to view / collapse rubric details for grading</summary>

### Educational Institution
- **Course**: WGU D280 JavaScript Programming 
- **Term**: April 1 - September 30, 2025
- **Institution**: Western Governors University

---

### A: IDENTIFY AN SVG

**SVG map identified for use in project**
  * **Author:** Al MacDonald [(**original artwork**)](https://commons.wikimedia.org/wiki/File:World_map_-_low_resolution.svg)
  * **Editor:** Fritz Lekschas [(**link to repo**)](https://github.com/flekschas/simple-world-map) 
  * **License:** Creative Commons Attribution-ShareAlike 3.0 Unported [(**link to License**)](https://github.com/flekschas/simple-world-map/blob/master/LICENSE) 

  **Map adapted for use in codebase** 

  * [**map-display.component.html**](src\app\features\interactive-map\components\map-display\map-display.component.html)

---

### B: API WEB LINKS
  * **Model:** [**country.interface.ts**](src\app\features\interactive-map\models\country.interface.ts)
  * **View:** [**country-information.component.html**](src\app\features\interactive-map\components\country-information\country-information.component.html)
  * **Service:** [**country-data.service.ts**](src\app\features\interactive-map\services\country-data.service.ts)

The following properties are displayed in the interface using both APIs [**GeoNames**](https://www.geonames.org/export/web-services.html) and [**Worldbank**](https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures)

  1. Country Name
  2. Country Capital
  3. Country Region
  4. Income Level
  5. "Two additional country properties of your choice":
      * Longitude
      * Latitude

**Additional API(s) used:**

[**Flag CDN**](https://flagcdn.com/)

**Additional data displayed:**
  * Area
  * Population
  * Languages
  * Currency Code
  * Flag Image

---

### C: ANGULAR ROUTING MODULE

1. **Turn the map into a component**
  * [**Interactive Map Component**](src\app\features\interactive-map) (full component assigned to the route)
    - [**Map Display Component**](src\app\features\interactive-map\components\map-display) (map turned into a component - child of full component)

2. **Assign it to the default url using a routing module**
  * App Level - [**app.routes.ts**](src\app\app.routes.ts)
  * Feature Level - [**interactive-map.routes.ts**](src\app\features\interactive-map\interactive-map.routes.ts) 
  * App Bootstrap [**app.config.ts**](src\app\app.config.ts)

---

### D: TWO COLUMN HTML LAYOUT
One column for the `map` and one column to show the required `country information`: [**map-container.component.html**](src\app\features\interactive-map\components\map-container\map-container.component.html)

---

### E: CONVERSION TO ANGULAR COMPONENT

Convert the SVG map into an interactive Angular component

  * Connect all the “path” tags inside the SVG file to mouse event handlers `(click)="onCountryClick('CN', 'Country Name', $event)"`: [**map-display.component.html**](src\app\features\interactive-map\components\map-display\map-display.component.html)

  * Each path is recognized and transmitted to the parent component hosting the map if a mouse event occurs `onCountryClick()`: 

    - `SVG` Path Click (html template has click event handlers) → [**map-display.component.html**](src\app\features\interactive-map\components\map-display\map-display.component.html)

    - `MapDisplayComponent` (event handler method processes the click and emits `countrySelected` to parent) → [**map-display.component.ts**](src\app\features\interactive-map\components\map-display\map-display.component)

    - `MapContainerComponent` (listens for and receives the emitted event via `(countrySelected)="onCountrySelected($event)"`, processes it, and loads data ) → [**map-container.component.ts**](src\app\features\interactive-map\components\map-container\map-container.component.ts)

---

### F: API SERVICE
API service with built-in Angular `HttpClient Module`

**Method - Takes country name as an input:**

Accepts a country name as an input parameter that returns additional information gathered from the API for the selected country

API calls [**country-data.service.ts**](src\app\features\interactive-map\services\country-data.service.ts)

  * `getGeoNamesData()`, `getWorldBankData()`: Pulls data from APIs used in app using `HttpClient` 
  * `getCombinedCountryData()`: Aggregates all of the data from different APIs into one object
  * `getCountryData()` --> `transformToCountryModel()`: Transforms the data and returns a `Country` object


**Method - Triggers API call and sets local variable**

Triggers the API call when a country is selected
Set a local variable that will receive the information about the country for display in the right column of the HTML page

[**map-container.component.ts**](src\app\features\interactive-map\components\map-container\map-container.component.ts)

  - `onCountrySelected()` - Event handling method that calls `countryService.getCountryData()` to get data then assigns the result to local variable `selectedCountryData`

  - `ngOnInit()` - State management method that subscribes to changes that are triggered when user selects a new country then `onCountrySelected(country)` triggers another API call

---

### G: COMPRESSED FILES TO INCLUDE

**HTML** Templates
  - [**index.html**](src\index.html)
  - [**country-information.component.html**](src\app\features\interactive-map\components\country-information\country-information.component.html)
  - [**map-container.component.html**](src\app\features\interactive-map\components\map-container\map-container.component.html)
  - [**map-display.component.html**](src\app\features\interactive-map\components\map-display\map-display.component.html)

**TS** Components, Models, Routes, Services, and Utilities
  - [**main.ts**](src\main.ts)
  - [**app.ts**](src\app\app.ts)
  - [**app.config.ts**](src\app\app.config.ts)

  Routes

  - [**app.routes.ts**](src\app\app.routes.ts)
  - [**interactive-map.routes.ts**](src\app\features\interactive-map\interactive-map.routes.ts)

  Components

  - Barrel file: [**\interactive-map\index.ts**](src\app\features\interactive-map\index.ts)
  - Parent [**map-container.component.ts**](src\app\features\interactive-map\components\map-container\map-container.component.ts)
  - [**map-display.component.ts**](src\app\features\interactive-map\components\map-display\map-display.component.ts)
  - [**country-information.component.ts**](src\app\features\interactive-map\components\country-information\country-information.component.ts)

  Models
  
  - Barrel file: [**\models\index.ts**](src\app\features\interactive-map\models\index.ts)
  - [**\models\country.interface.ts**](src\app\features\interactive-map\models\country.interface.ts)

  Services

  - Barrel file: [**\services\index.ts**](src\app\features\interactive-map\services\index.ts)
  - [**country-data.service.ts**](src\app\features\interactive-map\services\country-data.service.ts)
  - [**country-selection.service.ts**](src\app\features\interactive-map\services\country-selection.service.ts)
  - [**country-tooltip.service.ts**](src\app\features\interactive-map\services\country-tooltip.service.ts)
  - [**country-utilities.service.ts**](src\app\features\interactive-map\services\country-utilities.service.ts)

**SVG**
  - [**world-map.svg**](src\app\features\interactive-map\assets\maps\world-map.svg)
  
**JSON** configuration files
  - [**angular.json**](angular.json)
  - [**package-lock.json**](package-lock.json)
  - [**package.json**](package.json)
  - [**tsconfig.app.json**](tsconfig.app.json)
  - [**tsconfig.json**](tsconfig.json)

---

### H: CITATIONS AND RESOURCES

#### Inline citations

> **Image Attributions** Located at the bottom of the country details panel on the Interactive Map [ADD LINK]

#### **Citations for APIs and Image Sources**

> **GeoNames.** *GeoNames Web Services Documentation*. GeoNames, 2024, www.geonames.org/export/web-services.html. Accessed 27 Jul. 2025.
> 
> **The World Bank Group.** *World Bank Open Data API*. The World Bank, 2024, datahelpdesk.worldbank.org/knowledgebase/articles/889392. Accessed 27 Jul. 2025.
>
> **FlagCDN.** *Country Flag Images API*. FlagCDN, 2024, flagcdn.com/. Accessed 1 Aug. 2025.
>
> **Wikimedia Commons.** *SVG World Map*. Wikimedia Foundation, 2024, commons.wikimedia.org/wiki/Category:SVG_world_maps. Accessed 27 Jul. 2025.

#### **Resources Referenced and Tools & Tools Used**

> **Google Fonts.** *Raleway Font Family*. Google LLC, 2024, fonts.google.com/specimen/Raleway. Accessed 1 Aug. 2025.
>
> **Angular Team.** *Angular Documentation*. Google LLC, 2024, angular.io/docs. Accessed 26 Jul. 2025.
>
> **"RxJS Documentation."** *ReactiveX*, 2024, rxjs.dev/. Accessed 26 Aug. 2025.
>
> **TypeScript Team.** *TypeScript Handbook*. Microsoft Corporation, 2024, www.typescriptlang.org/docs/. Accessed 26 Aug. 2025.
>
> **"Angular CLI Overview and Command Reference.** " *Angular*, Google LLC, 2024, angular.io/cli. Accessed 26 Jul. 2025.
>
> **"Node.js Documentation."** *Node.js Foundation*, 2024, nodejs.org/en/docs/. Accessed 26 Jul. 2025.
>
> **"Jasmine Documentation."** *Jasmine*, Pivotal Software, 2024, jasmine.github.io/. Accessed 26 Jul. 2025.
>
> **"Karma Test Runner."** *Karma*, 2024, karma-runner.github.io/. Accessed 26 Jul. 2025.
>
> **Clintone, KC.** "The Ultimate Guide to Writing a Great README.md for Your Project." Medium, 15 May 2023, medium.com/@kc_clintone/the-ultimate-guide-to-writing-a-great-readme-md-for-your-project-3d49c2023357. Accessed 25 July. 2025.
>
> **Oseni, Bolaji.** "How to Write a Good README File for Your GitHub Project." freeCodeCamp, 8 Nov. 2022, www.freecodecamp.org/news/how-to-write-a-good-readme-file/. Accessed 25 July. 2025.
>
> **Singers, Matias.** "Awesome README." GitHub, 2024, github.com/matiassingers/awesome-readme. Accessed 25 July. 2025.
---

### I: Professional Communication
This project is documented in various README.md files and code comments throughout the codebase to reflect real world professional documentation methods. It will be in a state of ongoing development and maintenance as more features and improvements are added.

#### README Files Throughout the Codebase
  * **Main README.md** (YOU ARE HERE)
  * [**App README.md**](src\app\README.md)
  * [**Interactive Map Component README.md**](src\app\features\interactive-map\README.md)
  * [**Services README.md**](src\app\features\interactive-map\services\NOTES.md)
  * [**Models README.md**](src\app\features\interactive-map\models\README.md)
  * [**Components README.md**](src\app\features\interactive-map\components\README.md)
  * [**Country Information Component README.md**](src\app\features\interactive-map\components\country-information\README.md)
  * [**Map Container Component README.md**](src\app\features\interactive-map\components\map-container\README.md)
  * [**Map Display Component README.md**](src\app\features\interactive-map\components\map-display\README.md)

#### In-line comments (some examples)
[ADD EXAMPLES]


</details>

---

## Basic Angular Commands

<details>
  
  <summary>Click to view / collapse basic Angular Commands</summary>

---

  This project was created using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.3.

  ### Development server

  To start a local development server, run:

  ```bash
  ng serve
  ```

  Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

  ### Code scaffolding

  Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

  ```bash
  ng generate component component-name
  ```

  For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

  ```bash
  ng generate --help
  ```

  ### Building

  To build the project run:

  ```bash
  ng build
  ```

  This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

  ### Running unit tests

  To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

  ```bash
  ng test
  ```

  ### Running end-to-end tests

  For end-to-end (e2e) testing, run:

  ```bash
  ng e2e
  ```

  Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

  ### Additional Resources

  For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
        
</details>

---

# Documentation

[![Angular](https://img.shields.io/badge/Angular-17+-DD0031?style=flat-square&logo=angular)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen?style=flat-square)](https://github.com/your-username/interactive-map)

An interactive world map application built with Angular that allows users to explore countries and view country details from multiple APIs in an intuitive interface.

## Table of Contents 

- [**Features**](#features)
- [**Demo**](#demo)
- [**Installation**](#installation)
- [**Usage**](#usage)
- [**Technologies Used**](#technologies-used)
- [**Project Structure**](#project-structure)
- [**API Integration**](#api-integration)
- [**Development**](#development)
- [**Testing**](#testing)
- [**Credits**](#credits)
- [**Project Status**](#project-status)

**Other Project Notes:** [**NOTES.md**](NOTES.md) (link to another page)


## Features

### **Interactive Map**
  - **Clickable Countries**: Interactive SVG world map with hover effects
  - **Visual Feedback**: Active state highlighting for selected countries
  - **Smooth Animations**: CSS transitions for enhanced user experience

### **Country Data**
  - **Basic Information**: Capital, region, income level classification
  - **Demographics**: Population, area, languages spoken
  - **Economic Data**: Currency Codes
  - **Geographic Details**: Coordinates, neighboring countries (WILL ADD)
  - **Visual Elements**: Country flags and formatted data displays

### **Real-time Data Integration**
  - **Multiple APIs**: GeoNames, World Bank, FlagCDN API integration
  - **Loading States (WILL ADD)**: Visual feedback during data fetching
  - **Error Handling**: Graceful handling of API failures
  - **Data Transformation**: Clean, formatted presentation of raw API data

### **Modern UI/UX**
  - **Side Panel Display**: Dedicated information panel
  - **Tooltip System**: Interactive tooltips with positioning logic
  - **Loading Spinners (WILL ADD)**: Visual feedback for data loading states

## Demo

ADD SCREENSHOT

**[Live Demo](URL)** *(ADD DEMO URL ONCE DEPLOYED)*

## Installation

### Prerequisites

- **Node.js**: Version 18.x or higher
- **npm**: Version 9.x or higher (comes with Node.js)
- **Angular CLI**: Version 17.x or higher

```bash
  # Check your versions
  node --version
  npm --version
  ng version
```

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/interactive-map.git
   cd interactive-map
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API credentials**
    ```bash
      # Create environment configuration
      cp src/environments/environment.example.ts src/environments/environment.ts
    ```

    Edit `src/environments/environment.ts` with your API credentials:

    ```ts
      export const environment = {
        production: false,
        geoNamesUsername: 'your-geonames-username',
        worldBankApiUrl: 'https://api.worldbank.org/v2'
      };
    ```

4. **Start the development server**
    ```bash
      ng serve
    ```

5. **Open your browser**
   Navigate to `http://localhost:4200`

## Usage

### Basic Interaction

1. **Select a Country**: Click on any country on the world map
2. **View Information**: Country details will appear in the side panel
3. **Explore Data**: Browse through demographics, economic, and geographic information
4. **Visual Feedback**: Selected countries are highlighted with active states

### API Data Sources

The application fetches data from:
- **GeoNames API**: Geographic and demographic data
- **World Bank API**: Economic and development indicators
- **Flag CDN**: Country flag images

### Example Usage in Code

```ts
  // Selecting a country programmatically
  this.countrySelectionService.selectCountry({
    code: 'US',
    name: 'United States'
  });

  // Subscribing to country selection changes
  this.countrySelectionService.selectedCountry$.subscribe(country => {
    if (country) {
      console.log(`Selected: ${country.name}`);
    }
  });
```

## Technologies Used

### Frontend Framework
- **[Angular 17+](https://angular.io/)** - Standalone components architecture
- **[TypeScript 5.0+](https://www.typescriptlang.org/)** - Type-safe development
- **[RxJS](https://rxjs.dev/)** - Reactive programming and state management

### Styling & UI
- **[SCSS](https://sass-lang.com/)** - Enhanced CSS with variables and mixins (WILL CONVERT/REFACTOR LATER)
- **CSS Grid & Flexbox** - Modern layout techniques

### Development Tools
- **[Angular CLI](https://cli.angular.io/)** - Project scaffolding and build tools
- **[ESLint](https://eslint.org/)** - Code linting and quality assurance
- **[Prettier](https://prettier.io/)** - Code formatting

### APIs & Data Sources
- **[GeoNames API](https://www.geonames.org/export/web-services.html)** - Geographic data
- **[World Bank API](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392)** - Economic indicators
- **[Flag CDN](https://flagcdn.com/)** - Country flag images

### Testing
- **[Jasmine](https://jasmine.github.io/)** - Testing framework
- **[Karma](https://karma-runner.github.io/)** - Test runner
- **[Angular Testing Utilities](https://angular.io/guide/testing)** - Component testing

## Project Structure (UPDATE THIS)

```
src/
├── app/
│   ├── features/
│   │   └── interactive-map/
│   │       ├── components/
│   │       │   ├── map-container/
│   │       │   ├── map-display/
│   │       │   └── country-information/
│   │       ├── services/
│   │       │   ├── country-data.service.ts
│   │       │   ├── country-selection.service.ts
│   │       │   ├── country-tooltip.service.ts
│   │       │   └── country-utilities.service.ts
│   │       ├── models/
│   │       │   └── country.interface.ts
│   │       └── index.ts
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts (Root Component / Application SHell)
├── assets/
│   ├── maps/
└── main.ts (Bootstrap Component / Entry Point)
```

### Architecture Overview
- **Smart Components**: Handle business logic and state management
- **Dumb Components**: Pure presentation components
- **Services**: API integration, state management, and utilities
- **Models**: TypeScript interfaces for type safety
- **Barrel Exports**: Clean import statements

### **Project Structure**
- **Standard Angular CLI structure** with proper src, public, config files
- **Components organized in `/components` folder**
- **Services properly organized** in `/components/services/`
- **Feature-based organization** (country-information, map components)
- **Proper file extensions** (.ts, .html, .scss, .spec.ts)

### **Component Organization**
- **Each component has its own folder** with all related files
- **Consistent file naming** following Angular conventions
- **Test files included** (.spec.ts files present)
- **Separation of concerns** (HTML, CSS, TypeScript in separate files)

### **State Management Flow**

1. **User Interaction**: User clicks on a country in the map
2. **Event Handling**: `MapDisplayComponent` captures the click event
3. **Visual Update**: Component updates active country styling
4. **Event Emission**: Component emits `countrySelected` event to parent
5. **State Update**: `MapContainerComponent` receives event and updates services
6. **Data Fetching**: Container triggers API calls through services
7. **Data Binding**: Container passes data to child components via `@Input()`
8. **Template Update**: Child components render updated data

## API Integration

### GeoNames API
```ts
  // Geographic and demographic data
  const geoNamesUrl = 'https://secure.geonames.org/searchJSON';
  const params = {
    q: countryName,
    username: 'your-username',
    maxRows: '10'
  };
```

### World Bank API
```ts
  // Economic and development indicators
  const worldBankUrl = 'https://api.worldbank.org/v2/country';
  const countryUrl = `${worldBankUrl}/${countryCode}?format=json`;
```

## Development

### Development Server
```bash
  # Start development server
  ng serve

  # Start with specific port
  ng serve --port 4201

  # Start with host binding
  ng serve --host 0.0.0.0
```

### Building for Production
```bash
  # Build for production
  ng build

  # Build with specific configuration
  ng build --configuration production
```

### Code Generation
```bash
  # Generate component
  ng generate component features/new-feature

  # Generate service
  ng generate service services/new-service

  # Generate interface
  ng generate interface models/new-model
```

### Linting and Formatting
```bash
  # Run linting
  ng lint

  # Fix linting issues
  ng lint --fix

  # Format code with Prettier
  npm run format
```

## Testing (DEVELOPMENT STILL IN PROGRESS)

### Unit Tests
```bash
  # Run unit tests
  ng test

  # Run tests with coverage
  ng test --code-coverage

  # Run tests in watch mode
  ng test --watch
```

### End-to-End Tests
```bash
  # Run e2e tests
  ng e2e
```

### Testing Strategy
- **Component Testing**: Isolated component behavior
- **Service Testing**: API integration and business logic
- **Integration Testing**: Component interaction flows
- **Visual Testing**: UI consistency and responsiveness


## Credits

### APIs and Data Sources
- **[GeoNames](https://www.geonames.org/)** - Geographic data
- **[World Bank](https://www.worldbank.org/)** - Development data and indicator data
- **[Flag CDN](https://flagcdn.com/)** - Country flag images

### Technologies and Libraries
- **[Angular Team](https://angular.io/)** - Frontend framework
- **[RxJS Team](https://rxjs.dev/)** - Reactive programming library
- **[TypeScript Team](https://www.typescriptlang.org/)** - Type-safe JavaScript

## Project Status

### Current Version: v1.0.0

### Completed Features
- Interactive world map with country selection
- Real-time API data integration
- Country information display
- Error handling
- Tooltips

### In Development
- Testing
- Loading states (ADDING NEXT)
- Accessibility improvements (ADDING NEXT)
- Additional API integrations
- Performance optimizations

### Future Plans
- Enhanced data visualization
- Theme switching
- Multi-language support
- Advanced filtering and search
- Progressive Web App features
- Create a component-based architecture version

### Known Issues
- Data loading on click may be delayed
- Some smaller countries may be difficult to click
- API rate limiting may affect rapid country selection
- Browser compatibility testing needed for older versions
- Code cleanup needed (uppercase constants, stricter seperation of concerns, industry standard code comment formatting and style, css converted to SCSS, various other improvements)
