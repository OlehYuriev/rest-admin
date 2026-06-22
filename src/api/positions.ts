import type {
  TPositions,
  THideDishes,
  IMenuPositionItem,
  IngredientWithWeight,
} from 'src/types/menu-position';

import { $api } from 'src/utils/axios';
import { endpoints } from 'src/utils/endpoints';

import { getRequest, patchRequest } from './api-requests';

export type TParamsPositions = {
  category_ids?: string;
  search?: string;
};
export const fetchPositions = async (params?: TParamsPositions): Promise<IMenuPositionItem[]> => {
  const response = await getRequest<TPositions, TParamsPositions>(
    endpoints.admin.position.dish,
    params
  );
  return response.data;
};

// ----------------------------------------------------------------------

export const fetchPositionById = async (id: string) => {
  const response = await getRequest<IMenuPositionItem>(endpoints.admin.position.item(id));
  return response;
};

// ----------------------------------------------------------------------

export async function updatePositionItem(id: string, info: FormData) {
  const response = await $api.put(endpoints.admin.position.item(id), info, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

// ----------------------------------------------------------------------

export const fetchAllIngredients = async (): Promise<IngredientWithWeight[]> => {
  const response = await getRequest<IngredientWithWeight[]>(
    endpoints.admin.position.allIngredients
  );
  return response;
};

// ----------------------------------------------------------------------

export async function hideDishes(data: THideDishes): Promise<{ success: boolean }> {
  const response = await patchRequest<{ success: boolean }, THideDishes>(
    endpoints.admin.position.hide,
    data
  );
  return response;
}

// ----------------------------------------------------------------------

export async function changeMerchantType(
  type: string,
  data: Omit<THideDishes, 'hidden'>
): Promise<string> {
  const response = await patchRequest<string, Omit<THideDishes, 'hidden'>>(
    endpoints.admin.position.merchantType(type),
    data
  );
  return response;
}
