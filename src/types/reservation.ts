import type { TOrder } from './order';
import type { IImage } from './image';
import type { TTableItem } from './zone';
import type { IDatePickerControl } from './common';

// ----------------------------------------------------------------------

export type ICalendarFilters = {
  startDate: IDatePickerControl;
  endDate: IDatePickerControl;
  phone: string;
  number: string;
};

export type ICalendarDate = string | number;

export type ICalendarView = 'listDay' | 'resourceTimelineDay';

export type ICalendarRange = {
  start: ICalendarDate;
  end: ICalendarDate;
  resourceId: string;
  resourceZoneId: string;
} | null;

export type ICalendarEvent = {
  id: string;
  title: string;
  description: string;
  end: ICalendarDate;
  start: ICalendarDate;
  resourceId: string;
  phone: string;
  status: TReservationStatus;
  table: string;
  zone: string;
  guests: string;
  tabsterUser: TUsersInReservation | undefined;
  tabserUserGuest: TUsersInReservation[];
  number: string;
  orders?: TOrder[];
};

export type TReservation = {
  lang: string;
  search: string;
  date: string;
  data: ReservationItem[];
};

export type TUsersInReservation = {
  isInRestaurant: true;
  inReservationStatus: string;
  inReservationRole: 'owner' | 'guest';
  userId: string;
  avatar: IImage;
  name: string;
  phone: string;
};
export type ReservationItem = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  guests: number;
  status: TReservationStatus;
  number: string;
  table: TTableItem;
  description: string;
  usersInReservation: TUsersInReservation[];
  nonTabsterUser: {
    id: string;
    user_name: string;
    phone: string;
    description: string;
  };
  orders: TOrder[];
};

export type TReservationStatus = 'pre_order' | 'active' | 'canceled' | 'finished' | 'archived';
