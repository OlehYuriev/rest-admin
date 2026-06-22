import type { EventDropArg } from '@fullcalendar/core';
import type { EventImpl } from '@fullcalendar/core/internal';
import type {
  ICalendarEvent,
  ReservationItem,
  ICalendarFilters,
  TUsersInReservation,
} from 'src/types/reservation';

import { fDate, fTime, fIsBetween, fTimestamp } from 'src/utils/format-time';

type TTimeDetails = {
  durationInMinutes: number;
  startTime: string | null;
  startDate: string | null;
};

export const calculateTimeDetails = (startStr: string, endStr: string): TTimeDetails => {
  const startDateTimestamp = fTimestamp(startStr);
  const endDateTimestamp = fTimestamp(endStr);

  const durationInMinutes = Math.round(
    ((endDateTimestamp as number) - (startDateTimestamp as number)) / 1000 / 60
  );
  const startDate = fDate(startStr, 'YYYY-MM-DD');
  const startTime = fTime(startStr, 'HH:mm');

  return {
    durationInMinutes,
    startTime,
    startDate,
  };
};

// ----------------------------------------------------------------------

export function generateEventUpdate(event: EventImpl, newResource?: EventDropArg['newResource']) {
  const { startStr, endStr, _def } = event;

  const { durationInMinutes, startDate, startTime } = calculateTimeDetails(startStr, endStr);

  const updateItem = {
    date: startDate,
    startTime,
    duration: durationInMinutes,
    table_id: newResource?._resource ? newResource?._resource.id : _def.extendedProps.table,
    zone_id: newResource?._resource
      ? newResource._resource.extendedProps.zoneId
      : _def.extendedProps.zone,
    guests: Number(_def.extendedProps.guests),
  };
  return updateItem;
}

// ----------------------------------------------------------------------

export const transformReservationData = (data: ReservationItem[]) =>
  data.map((item) => {
    const startDateTime = `${item.date}T${item.startTime}`;
    const endDateTime = `${item.date}T${item.endTime}`;
    const hasUsersInReservation = item.usersInReservation.length > 0;
    const tabsterUser = hasUsersInReservation
      ? item.usersInReservation.find(
          (user: TUsersInReservation) => user.inReservationRole === 'owner'
        )
      : undefined;

    const tabserUserGuest = hasUsersInReservation
      ? item.usersInReservation.filter(
          (user: TUsersInReservation) => user.inReservationRole !== 'owner'
        )
      : [];

    return {
      id: item?.id,
      description: item?.description || '',
      start: startDateTime,
      end: endDateTime,
      title: item?.nonTabsterUser?.user_name || tabsterUser?.name || '',
      resourceId: item?.table?.id,
      phone: item?.nonTabsterUser?.phone || tabsterUser?.phone || '',
      status: item?.status,
      table: item?.table?.id,
      zone: item?.table?.zone?.id || '',
      guests: item?.guests.toString() || '',
      tabsterUser,
      number: item?.number,
      tabserUserGuest,
      orders: item?.orders || [],
    };
  });

// ----------------------------------------------------------------------

type applyFilterReservationProps = {
  dateError: boolean;
  filters: ICalendarFilters;
  inputData: ICalendarEvent[];
};

export function applyFilterReservation({
  inputData,
  filters,
  dateError,
}: applyFilterReservationProps) {
  const { startDate, endDate, phone } = filters;

  const stabilizedThis = inputData.map((el, index) => [el, index] as const);

  inputData = stabilizedThis.map((el) => el[0]);

  if (!dateError) {
    if (startDate && endDate) {
      inputData = inputData.filter((event) => fIsBetween(event.start, startDate, endDate));
    }
  }
  if (phone) {
    inputData = inputData.filter((event) => event.phone.includes(phone));
  }

  return inputData;
}

// ----------------------------------------------------------------------

export const _statusReservation = [
  { value: 'pre_order', label: 'Попереднє бронювання' },
  { value: 'active', label: 'Активне бронювання' },
  { value: 'canceled', label: 'Скасоване бронювання' },
  { value: 'finished', label: 'Завершене бронювання' },
  { value: 'archived', label: 'Архівне бронювання' },
];

export const _hoursReservation = [
  { value: '30', label: '30 хв' },
  { value: '60', label: '1 год' },
  { value: '90', label: '1,5 год' },
  { value: '120', label: '2 год' },
  { value: '150', label: '2,5 год' },
  { value: '180', label: '3 год' },
  { value: '210', label: '3,5 год' },
  { value: '240', label: '4 год' },
  { value: '270', label: '4,5 год' },
  { value: '300', label: '5 год' },
  { value: '330', label: '5,5 год' },
  { value: '360', label: '6 год' },
  { value: '390', label: '6,5 год' },
  { value: '420', label: '7 год' },
  { value: '450', label: '7,5 год' },
  { value: '480', label: '8 год' },
];
