import type { NewIngredientSchemaType } from 'src/sections/current-restaurant/menu/position/utils/scheme';

import type { IImage } from './image';
import type { IDateValue } from './common';
import type { TModifierGroups } from './modifier';

export type TPositions = {
  total: number;
  query: {
    category_ids: string[];
    search: string;
  };
  data: IMenuPositionItem[];
};
export type INutritionalValues = {
  protein: number;
  fat: number;
  carbohydrates: number;
};
export type IIngredientItem = {
  ingredient: {
    id: string;
    kcal: number;
    nutritional_values: INutritionalValues;
    translations: Record<string, { name: string }>;
  };
  weight: number;
};
export type IngredientWithWeight = {
  id: string;
  kcal: number;
  nutritional_values: INutritionalValues;
  translations: Record<string, { name: string }>;
  weight: number;
};
export type IFlatIngredientItem = Omit<IIngredientItem, 'ingredient'> & {
  id: string;
  kcal: number;
  protein: number;
  fat: number;
  carbohydrates: number;
};

export type ITranslation = {
  name: string;
  description: string;
};

export enum DishTypeEnum {
  FastFood = 'Фастфуд',
  Soups = 'Супи',
  Pasta = 'Паста',
  MacaroniAndPasta = 'Макарони та паста',
  MeatDishes = 'Мʼясні страви',
  FishDishes = 'Рибні страви',
  Salads = 'Салати',
  Snacks = 'Закуски',
  Desserts = 'Десерти',
  Bakery = 'Випічка',
  Drinks = 'Напої',
  Other = 'Інше',
}
export type IMenuPositionItem = {
  id: string;
  category_id: string;
  dish_image: IImage | null;
  translations: Record<string, ITranslation>;
  created: IDateValue;
  updated: IDateValue;
  nutritional_values: INutritionalValues;
  ingredients: IIngredientItem[];
  price: number;
  weight: string;
  kcal: number;
  cooking_time: number;
  dish_type: DishTypeEnum;
  hidden: 1 | 0;
  hidden_on_poster: 1 | 0;
  is_main: boolean;
  weights: number[];
  weight_flag: 1 | 0;
  merchantType: 'ФОП' | 'ТОВ';
  synchronized: IDateValue;
  modifier_groups: TModifierGroups[];
  posterDish: TPosterDish;
};

export type TPosterDish = {
  weight_flag: number;
  name: string;
  description: string;
  price: number;
  category_name: string;
  photo: string;
};
export type IMenuPositionItemData = Omit<
  IMenuPositionItem,
  'id' | 'dish_image' | 'created' | 'ingredients'
> & {
  images?: string | File | null;
  ingredients: IngredientsData[];
};
export type ICategoryName = {
  name: string;
  id: string;
};
export type IMenuPositionTableFilters = {
  name: string;
  category: string[];
  status: string;
};

export type ICreateIngredient = {
  translations: { [key: string]: { name: string } };
  weight: number;
  kcal: number;
  nutritional_values: { protein: number; fat: number; carbohydrates: number };
};

export type IngredientsData =
  | Omit<IngredientWithWeight, 'nutritional_values' | 'kcal' | 'translations'>
  | Omit<IngredientWithWeight, 'id'>;

export type THideDishes = {
  dishIds: string[];
  hidden: number;
};

export type IngredientWithoutPosterDish = Omit<NewIngredientSchemaType, 'posterDish'>;
