export type ITranslation = {
  name: string;
};
export interface IMenuCategoryItem {
  id: string;
  translations: Record<string, ITranslation>;
  image: string | null;
  deleted: string;
  externalId: string;
  priority: number;
  scheduled: boolean;
  status: 'open' | 'hidden';
  positionsCount?: number;
}

export type IMenuCategoryTableFilters = {
  name: string;
  status: string[];
};
