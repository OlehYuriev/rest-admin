import type { IImage, IImageWithId } from './image';

type ITranslation = {
  name: string;
};
export interface IZone {
  id: string;
  translations: Record<string, ITranslation>;
  width: number;
  length: number;
  tables: ITable[];
  sort_order: number | string;
  zonePlanImage?: string | null;
  is_hidden: boolean;
}

export interface ITable {
  id: string;
  position_x: number;
  position_y: number;
  restaurant_id: string;
  zone_id: string;
  width: number;
  height: number;
  translations: Record<string, ITranslation>;
  shape: string;
  seats: number;
  min_seats: number;
  max_seats: number;
  images: IImageWithId[];
  length: number;
  hidden: 0 | 1;
}

export type TZoneInTable = {
  id: string;
  name: string;
  tables: Omit<ITable, 'translations' | 'images' | 'images'> & {
    name: string;
    description: string;
  };
};

export type TTableItem = {
  id: string;
  name: string;
  seats: number;
  zone: {
    id: string;
    name: string;
    tables: TZoneInTable[];
  };
  image: IImage;
};
