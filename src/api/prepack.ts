import type { TParamsPrepck, TPrepackGetListResponse } from 'src/types/prepack';

import { $api } from 'src/utils/axios';
import { endpoints } from 'src/utils/endpoints';

import { getRequest } from './api-requests';

export const fetchPrepackList = async (
  params?: TParamsPrepck
): Promise<TPrepackGetListResponse> => {
  const response = await getRequest<TPrepackGetListResponse, TParamsPrepck>(
    endpoints.admin.prepack.root,
    params
  );
  return response;
};

// ----------------------------------------------------------------------

export async function deletePrepack(id: string): Promise<void> {
  await $api.delete(endpoints.admin.prepack.item(id));
}
