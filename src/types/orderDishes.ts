import type { TDishImage } from './image';
import type { TModifierOorderDishes } from './modifier';
import type { IMenuPositionItem } from './menu-position';

type TranslationUA = {
  description: string;
  dish_id: string;
  id: string;
  language: { id: string; code: 'ua'; name: 'Українська' };
  language_id: string;
  name: string;
};

type TranslationEN = {
  description: string;
  dish_id: string;
  id: string;
  language: { id: string; code: 'en'; name: 'English' };
  language_id: string;
  name: string;
};
export type IMenuPositionItemWithCustomTranslate = Omit<
  IMenuPositionItem,
  'translations' | 'dish_image'
> & {
  translations: [TranslationUA, TranslationEN];
  dish_images: TDishImage[];
};
export type TOrderDishes = {
  dish: IMenuPositionItemWithCustomTranslate;
  modifiers?: TModifierOorderDishes[];
  price?: number;
  orderDishId: string;
  dish_weight: number;
  quantity: number;
  userId: string;
};
