export type IImage = {
  s: string;
  l: string;
  m: string;
  xl: string;
};

export type IImageWithId = { id: string; image: IImage };
export type TDishImage = {
  created: string;
  dish_id: string;
  id: string;
  image: IImage;
  is_main: boolean;
  updated: string;
};
