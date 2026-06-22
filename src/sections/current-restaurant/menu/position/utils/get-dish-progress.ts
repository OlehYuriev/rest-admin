import type { IMenuPositionItem } from 'src/types/menu-position';

import { isNutritionFilled } from './is-nutrition-fille';

export const getDishProgress = (row: IMenuPositionItem) => [
  {
    name: 'Фото страви',
    value: row?.dish_image?.m || '',
  },
  {
    name: "Ім'я(укр)",
    value: row?.translations?.ua?.name || '',
  },
  {
    name: "Ім'я(англ)",
    value: row?.translations.en?.name || '',
  },
  {
    name: 'Опис(укр)',
    value: row?.translations?.ua?.description || '',
  },
  {
    name: 'Опис(англ)',
    value: row?.translations.en?.description || '',
  },
  {
    name: 'Категорія',
    value: row?.category_id || '',
  },
  {
    name: 'ФОП або ТОВ',
    value: row?.merchantType || '',
  },
  {
    name: 'Тип страви',
    value: row?.dish_type || '',
  },
  {
    name: 'КБЖВ',
    value: isNutritionFilled(row.nutritional_values, row.kcal),
  },
  {
    name: 'Час приготування',
    value: row?.cooking_time || 0,
  },
  {
    name: 'Вага страви',
    value: row?.weight || 0,
  },
];
