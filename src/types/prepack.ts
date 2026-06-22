import type { IIngredientItem } from './menu-position';

export type IMenuPrepckTableFilters = {
  name: string;
};

export type TParamsPrepck = {
  offset: string;
  limit: string;
  search?: string;
};
export type ITranslationPrepack = {
  name: string;
};

export type TPrepackGetListResponse = {
  data: TPrepackItem[];
  total: number;
};
export type TPrepackItem = {
  id: string;
  weight: number;
  translations: Record<string, ITranslationPrepack>;
  ingredients: IIngredientItem[];
  created: string;
};
