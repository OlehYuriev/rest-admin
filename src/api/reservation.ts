import type { TReservation, ReservationItem, TReservationStatus } from 'src/types/reservation';

import { $api } from 'src/utils/axios';
import { endpoints } from 'src/utils/endpoints';

import { getRequest, putRequest, postRequest } from './api-requests';

export type TReservationParams = {
  lang: string;
  date: string | null;
  search?: string;
};
export const fetchReservation = async (params?: TReservationParams): Promise<TReservation> => {
  const response = await getRequest<TReservation, TReservationParams>(
    endpoints.admin.reservation.root,
    params
  );
  return response;
};

// ----------------------------------------------------------------------

export type TInfoReservation = {
  user_name: string;
  phone: string;
  table_id: string;
  date: string | null;
  startTime: string | null;
  guests: number;
  duration: number;
  description: string;
  status: TReservationStatus;
  zone_id: string;
};
export async function updateReservation(
  id: string,
  requestData: Partial<TInfoReservation>
): Promise<ReservationItem> {
  const response = await putRequest<ReservationItem, Partial<TInfoReservation>>(
    endpoints.admin.reservation.update(id),
    requestData
  );

  return response;
}

// ----------------------------------------------------------------------

export async function createReservation(
  requestData: Partial<TInfoReservation>
): Promise<ReservationItem> {
  const response = postRequest<ReservationItem, Partial<TInfoReservation>>(
    endpoints.admin.reservation.root,
    requestData
  );
  return response;
}

// ----------------------------------------------------------------------

export async function changeStatusReservation(
  id: string,
  status: TReservationStatus
): Promise<ReservationItem> {
  const response = await $api.patch<ReservationItem>(endpoints.admin.reservation.update(id), {
    status,
  });
  return response.data;
}
