/** Barrel export file for full interactive map component.
 * 
 * This file makes it easier to import all components, models, services, and routes related to the interactive map feature by providing a single entry point so the component can be used in other parts of the application without needing to import each of the items individually.
 *
 * The 'barrel' analogy refers to the fact that the index file automatically knows to collect all of the exports from the file list into one container, grouping them into one export that makes each model, service, route, and component that creates the feature available by pointing to this index.ts file.
 * 
 *  For @example: Without the barrel export file (more tedious):
 * 
 *      import { MapContainerComponent, MapDisplayComponent, CountryInformationComponent } from './components';
 *      import { Country, CountrySelectionService, CountryDataService, CountryUtilsService, TooltipService } from './services';
 *      import { INTERACTIVE_MAP_ROUTES } from './interactive-map.routes';
 *      import { Country, CountrySelection, CountryApiData } from './models';
 *      
 *     -EJIO
 *      
 */

export * from './components/map-container/map-container.component';
export * from './components/map-display/map-display.component';  
export * from './components/country-information/country-information.component';
export * from './services';
export * from './models';
export * from './interactive-map.routes';