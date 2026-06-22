import type { TVisitorsData } from 'src/types/visitors';

import { endpoints } from 'src/utils/endpoints';

import { getRequest } from './api-requests';

export type TParamsVisitors = {
  name?: string;
  phone?: string;
  offset: string;
  limit: string;
  is_in_restaurant?: boolean;
};
export const fetchVisitors = async (params?: TParamsVisitors) => {
  const response = await getRequest<TVisitorsData, TParamsVisitors>(
    endpoints.admin.visitors.root,
    params
  );
  return response;
};
