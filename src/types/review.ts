import type { IDateValue, IDatePickerControl } from './common';

export type IReviewTableFilters = {
  name: string;
  text: string;
  restaurant: string[];
  endDate: IDatePickerControl;
  startDate: IDatePickerControl;
};

export type IReviewItem = {
  id: string;
  name: string;
  idUser: string;
  phoneNumber: string;
  createdAt: IDateValue;
  rating: number;
  status: string;
  text: string;
  audio: string;
  media: string;
  restaurant: string;
  restaurantAddress: string;
};
