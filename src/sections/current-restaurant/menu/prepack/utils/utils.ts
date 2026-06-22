// ----------------------------------------------------------------------

import type { TPrepackItem } from 'src/types/prepack';

import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

export function PrepackValues(currentData?: TPrepackItem | null) {
  return {
    ingredients:
      currentData?.ingredients.map((item) => ({
        weight: item.weight || 0,
        ingredient: {
          id: item.ingredient?.id || '',
          kcal:
            item.ingredient?.kcal && item.weight ? (item.ingredient.kcal * item.weight) / 100 : 0,
          nutritional_values: {
            protein:
              item.ingredient?.nutritional_values?.protein && item.weight
                ? (item.ingredient.nutritional_values.protein * item.weight) / 100
                : 0,
            fat:
              item.ingredient?.nutritional_values?.fat && item.weight
                ? (item.ingredient.nutritional_values.fat * item.weight) / 100
                : 0,
            carbohydrates:
              item.ingredient?.nutritional_values?.carbohydrates && item.weight
                ? (item.ingredient.nutritional_values.carbohydrates * item.weight) / 100
                : 0,
          },
          translations: item.ingredient?.translations || null,
        },
      })) || [],

    translations: TRANSLATION_LANGUAGES.reduce(
      (acc, lang) => {
        const translation = currentData?.translations[lang.code];
        acc[lang.code] = {
          name: translation?.name.trim() || '',
        };
        return acc;
      },
      {} as Record<string, { name: string }>
    ),
  };
}

export function NewIngredientValues() {
  return {
    createIngredient: [],
  };
}
export const HEAD_PREPACK = [
  {
    id: 'translations.ua.name',
    label: 'Назва напівфабрикату',
    width: '50%',
  },

  {
    id: 'created',
    label: 'Дата додавання',
    align: 'center',
  },

  {
    id: 'weight',
    label: 'Грами',
  },
  {
    id: 'link',
    label: '',
    width: '100px',
  },
];
