import type { IIntegrationSystem } from 'src/types/integration-system';

import { $api } from 'src/utils/axios';
import { endpoints } from 'src/utils/endpoints';
import { handleError } from 'src/utils/errorHandler';

export const IntegrationSystem: IIntegrationSystem[] = [
  {
    id: '1',
    logo: '/assets//logo-integration-system/poster.svg',
    title: 'Poster. POS система',
    content:
      'В цій системі будуть працювати ваші офіціанти та буде вестись головний облік продукції',
    totalViews: 2,
    info: ['Позиції', 'Працівники', 'Податки', 'Аналітика'],
    connect: async (token: string, restaurantName: string) => {
      const requestBody = { token, posterLang: 'ua', restaurantName };
      try {
        await $api.post(endpoints.poster, requestBody);
      } catch (error) {
        console.log(error);
        handleError(error);
        throw error;
      }
    },
    disConnect: async () => {
      try {
        $api.delete(endpoints.poster);
      } catch (error) {
        console.log(error);
        handleError(error);
        throw error;
      }
    },
  },
];
