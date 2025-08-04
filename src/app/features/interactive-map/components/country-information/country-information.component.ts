import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Country } from '../../models';

@Component({
  standalone: true,
  selector: 'app-country-information',
  imports: [CommonModule],
  templateUrl: './country-information.component.html',
  styleUrls: ['./country-information.component.scss']
})

// CountryInformationComponent displays detailed information about a selected country
// It receives country data from the parent component (MapContainerComponent) via an input property
export class CountryInformationComponent {
  // Using the 'Country' model to type the input
  // This allows the parent component to pass a 'Country' object
  // or null if no country is selected
  @Input() country: Country | null = null; 
}