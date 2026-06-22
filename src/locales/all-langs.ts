// core (MUI)
import { ukUA as ukUACore } from '@mui/material/locale';
// date pickers (MUI)
import { enUS as enUSDate, ukUA as ukUADate } from '@mui/x-date-pickers/locales';
// data grid (MUI)
import { enUS as enUSDataGrid, ukUA as ukUADataGrid } from '@mui/x-data-grid/locales';

// ----------------------------------------------------------------------

export const allLangs = [
  {
    value: 'ua',
    label: 'Українська',
    countryCode: 'UA',
    adapterLocale: 'uk',
    numberFormat: { code: 'uk-UA', currency: 'UAH' },
    systemValue: {
      components: { ...ukUACore.components, ...ukUADate.components, ...ukUADataGrid.components },
    },
  },
  {
    value: 'en',
    label: 'English',
    countryCode: 'GB',
    adapterLocale: 'en',
    numberFormat: { code: 'en-US', currency: 'USD' },
    systemValue: {
      components: { ...enUSDate.components, ...enUSDataGrid.components },
    },
  },
];

/**
 * Country code:
 * https://flagcdn.com/en/codes.json
 *
 * Number format code:
 * https://gist.github.com/raushankrjha/d1c7e35cf87e69aa8b4208a8171a8416
 */
