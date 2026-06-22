import type { IImage } from './image';

export type IPhonesItem = {
  name: string;
  number: string;
};

export type IWorkingHours = {
  dayOfWeek: string;
  openTime: string;
  closeTime: string;
  is_closed: boolean;
};

export type ISocial = {
  instagram: string;
  facebook: string;
  google: string;
  tiktok: string;
  ourSite: string;
};
export type ITranslation = {
  name: string;
  description: string;
};

export type IImages = {
  created: string;
  id: string;
  image: IImage;
  is_main: boolean;
  restaurant_id: string;
  updated: string;
  video: Record<string, never>;
};

export type ITags = {
  id: string;
  translations: Record<string, { name: string }>;
  category: Record<string, { name: string }>;
};
export type IAddress = {
  translations: Record<string, { city: string; street: string }>;
  latitude: number;
  longitude: number;
  google_maps_link: string;
  location: { type: string; coordinates: number[] };
};
export type IAboutGeneralInfo = {
  id: string;
  logo: IImage;
  translations: Record<string, ITranslation>;
  images: IImages[];
  is_reservation_available: boolean;
  restaurant_tags: ITags[];
  preorder_allow_days: number;
  type: string;
  address: IAddress;
  wifi: {
    name: string;
    password: string;
  };
  phone: string;
  status: 'active' | 'inactive' | 'blocked' | 'on_moderation';
  work_schedule: IWorkingHours[];
  workingInBlackout: boolean;
  blackoutMode: boolean;
  social: ISocial;
  is_published: boolean;
};

export type IUpdateRestaurant = {
  restaurant_data: {
    translations: Record<string, ITranslation>;
    wifi: {
      name: string;
      password: string;
    };
    restaurant_image_ids: string[];
    phone: string;
    social: ISocial;
    type: string;
    restaurant_tags: string[];
  };
  work_schedule: IWorkingHours[];
  address: Omit<IAddress, 'location'>;
};
