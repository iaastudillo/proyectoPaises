import { Component } from '@angular/core';
import { CountryListComponent } from '../../components/country-list.component/country-list.component';
import { CountrySearchInputComponent } from '../../components/country-search-input.component/country-search-input.component';

@Component({
  selector: 'by-capital',
  imports: [CountrySearchInputComponent, CountryListComponent],
  templateUrl: './by-capital-page.component.html',
})
export class ByCapitalPageComponent {
  onSearch(value: string) {
    console.log(value);
  }
}
