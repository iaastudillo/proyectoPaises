import { Component, inject, signal } from '@angular/core';
import { map } from 'rxjs';
import { CountryListComponent } from '../../components/country-list.component/country-list.component';
import { CountrySearchInputComponent } from '../../components/country-search-input.component/country-search-input.component';
import { Country } from '../../interfaces/country.interface';
import { CountryMapper } from '../../mappers/country.mapper';
import { CountryService } from '../../services/country.service';

@Component({
  selector: 'by-capital',
  imports: [CountrySearchInputComponent, CountryListComponent],
  templateUrl: './by-capital-page.component.html',
})
export class ByCapitalPageComponent {
  countryService = inject(CountryService);

  isLoading = signal(false);
  isError = signal<string | null>(null);
  coutries = signal<Country[]>([]);

  onSearch(query: string) {
    console.log(query);

    if (this.isLoading()) return;

    this.isLoading.set(true);
    this.isError.set(null);

    this.countryService
      .searchByCapital(query)
      .pipe(map((items) => CountryMapper.mapRestCountryItemsToCountryArray(items)))
      .subscribe((countries) => {
        console.log(countries);

        this.isLoading.set(false);
        this.coutries.set(countries);
      });
  }
}
