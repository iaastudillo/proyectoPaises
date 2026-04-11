import { Routes } from '@angular/router';
import { ByCapitalPageComponent } from './pages/by-capital-page.component/by-capital-page.component';
import { CountryLayoutComponent } from './layouts/CountryLayout/CountryLayout.component';
import { ByCountryPageComponent } from './pages/by-country-page.component/by-country-page.component';
import { ByRegionPageComponent } from './pages/by-region-page.component/by-region-page.component';

export const countryRoutes: Routes = [
  {
    path: '',
    component: CountryLayoutComponent,
    children: [
      {
        path: 'by-capital',
        component: ByCapitalPageComponent,
      },
      //byCountryPage
      {
        path: 'by-country',
        component: ByCountryPageComponent,
      },
      //byRegionPage
      {
        path: 'by-region',
        component: ByRegionPageComponent,
      },
      {
        path: 'by/:code',
        component: ByCountryPageComponent,
      },
      {
        path: '**',
        redirectTo: 'by-capital',
      },
    ],
  },
  /*
  {
    path: 'country',
  },
  {
    path: '**',
    redirectTo: '',
  },
  */
];

export default countryRoutes;
