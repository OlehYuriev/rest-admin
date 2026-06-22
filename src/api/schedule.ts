import type { TSchedule } from 'src/types/schedule';

import { $api } from 'src/utils/axios';
import { endpoints } from 'src/utils/endpoints';

import { putRequest, postRequest } from './api-requests';

export async function deleteSchedule(id: string): Promise<void> {
  await $api.delete(endpoints.admin.schedule.root(id));
}

// ----------------------------------------------------------------------

export async function createSchedule(id: string, data: Omit<TSchedule, 'id'>): Promise<TSchedule> {
  const response = await postRequest<TSchedule, Omit<TSchedule, 'id'>>(
    endpoints.admin.schedule.root(id),
    data
  );

  return response;
}

// ----------------------------------------------------------------------

export async function updateSchedule(id: string, data: Omit<TSchedule, 'id'>): Promise<TSchedule> {
  const response = await putRequest<TSchedule, Omit<TSchedule, 'id'>>(
    endpoints.admin.schedule.root(id),
    data
  );

  return response;
}
