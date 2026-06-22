import type { IImage } from './image';

export type IVisitorsTableFilters = {
  name: string;
  phone: string;
  status: string;
};

export type TVisitorsData = {
  data: TVisitorsItem[];
  total: number;
};
export type TVisitorsItem = {
  id: string;
  name: string;
  phone: string;
  receipts_count: number;
  avatar: IImage;
  status: string;
};
