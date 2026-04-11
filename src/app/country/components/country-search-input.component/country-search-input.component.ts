import { Component, input, output } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './country-search-input.component.html',
})
export class CountrySearchInputComponent {
  value = output<string>();
  placeholder = input('Buscar');
  // onSearch(value: string) {
  //   this.value.emit(value);
  // }
}
