import type { IImage } from './image';

export type DishesGroup = {
  orderDishId: string;
  dishId: string;
  dishName: string;
  price: number;
  dishImage: IImage | null;
  percentage: number | null;
};
