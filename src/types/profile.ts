import type { IImage } from './image';

export type IProfile = {
  image: IImage;
  name: string;
  phone: string;
  email: string;
  role: string;
  synced_with_poster: boolean;
};
