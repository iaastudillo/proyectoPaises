import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-country.interface';

const API_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  constructor() {}

  private http = inject(HttpClient);

  searchByCapital(query: string) {
    query = query.toLowerCase();
    const url = `${API_URL}/capital/${query}`;
    return this.http.get<RESTCountry[]>(url);
  }
}
