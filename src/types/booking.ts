import type { IDateValue, IDatePickerControl } from './common';

export type IBookingsTableFilters = {
  name: string;
  status: string;
  service: string[];
  endDate: IDatePickerControl;
  startDate: IDatePickerControl;
};
export type IBooking = {
  id: string;
  avatarUrl: string;
  name: string;
  phoneNumber: string;
  createDate: IDateValue;
  planned: IDateValue;
  orders: string;
  guests: number;
  status: string;
  restaurant: string;
  restaurantID: string;
};
