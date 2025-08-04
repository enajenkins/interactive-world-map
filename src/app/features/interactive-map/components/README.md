# Interactive Map Components Overview

The components that define the user interface and interactions for the Interactive World Map application using modern Angular practices:

- **Standalone Components**: Self-contained components using standalone architecture
- **Smart/Dumb Pattern**: Clear separation between container and presentation components
- **Reactive Programming**: Observable-based data flow and state management
- **Type Safety**: Full TypeScript integration with interface-driven development

## Component Hierarchy

- **App Component** (Root)
  - **MapContainerComponent** (Smart/Container Component)
    - **MapDisplayComponent** (Presentation Component)
    - **CountryInformationComponent** (Presentation Component)

## Components

**MapContainerComponent**
  * Smart parent component that contains the entire map feature.
  * Handles child component communication, state management, and service management 

**MapDisplayComponent**
  * Dumb child component that renders the SVG map into the presentation layer
  * Handles UI interactions, presentation, input and output of data

**CountryInformationComponent**
  * Dumb child component that renders the country data into the presentation layer
  * Handles presentation, output of data
