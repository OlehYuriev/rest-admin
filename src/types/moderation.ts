import type { IDateValue, IDatePickerControl } from './common';

export type IModerationTableFilters = {
  name: string;
  status: string;
  service: string[];
  endDate: IDatePickerControl;
  startDate: IDatePickerControl;
};
export type IModeration = {
  id: string;
  name: string;
  profileType: string;
  contentType: string;
  createdAt: IDateValue;
  status: string;
};
