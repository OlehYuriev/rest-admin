import type {
  IIngredientItem,
  IngredientsData,
  ICreateIngredient,
  IMenuPositionItem,
  INutritionalValues,
  IngredientWithoutPosterDish,
} from 'src/types/menu-position';

import { addComma, removeComma, formatNumberWithComma } from 'src/utils/format-number';

import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import { DishTypeEnum } from 'src/types/menu-position';

import type { TPosterDishWithStringPrice } from '../../view';

export const createPayload = (
  data: IngredientWithoutPosterDish,
  ingredientsData: IngredientsData[],

  isChecked: 0 | 1
) => ({
  translations: {
    ...data.translations,
    en: {
      name: !data?.translations?.en?.name
        ? data?.translations?.ua?.name
        : data?.translations?.en?.name,
      description: !data?.translations?.en?.description
        ? data?.translations?.ua?.description
        : data?.translations?.en?.description,
    },
  },
  category_id: data.category,
  kcal: Number(data?.kcal) || 0,
  price: removeComma(formatNumberWithComma(data.price)),
  dish_type: data.dish_type || DishTypeEnum.Other,
  hidden: isChecked,
  sort_order: 0,
  cooking_time: data.cooking_time,
  weight_flag: 0,
  weight:
    data?.weights.length > 0
      ? data?.weights.reduce((sum, item) => sum + Number(item.value), 0)
      : data.weight,
  weights: data?.weights.map((item) => item.value) || [],
  images: data.dish_image,
  type: 0,
  nutritional_values: {
    protein: Number(data?.nutritional_values?.protein) || 0,
    fat: Number(data?.nutritional_values?.fat) || 0,
    carbohydrates: Number(data?.nutritional_values?.carbohydrates) || 0,
  },
  ingredients: ingredientsData || [],
  is_main: data.is_main || false,
  merchantType: data?.merchantType || 'ФОП',
});

export const getIngredientsData = (
  ingredients: IIngredientItem[],
  createIngredient: ICreateIngredient[]
) => {
  const ingredientsArray = ingredients.map((item) => ({
    id: item.ingredient.id,
    weight: item.weight,
  }));

  return [...ingredientsArray, ...(createIngredient.length > 0 ? createIngredient : [])];
};

// ----------------------------------------------------------------------

export function ingredientValues(currentData?: IMenuPositionItem | null) {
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
    dish_type: Object.values(DishTypeEnum).includes(currentData?.dish_type as DishTypeEnum)
      ? (currentData?.dish_type as DishTypeEnum)
      : DishTypeEnum.Other,
    translations: TRANSLATION_LANGUAGES.reduce(
      (acc, lang) => {
        const translation = currentData?.translations[lang.code];
        acc[lang.code] = {
          name: translation?.name.trim() || '',
          description: translation?.description || '',
        };
        return acc;
      },
      {} as Record<string, { name: string; description: string }>
    ),
    dish_image: currentData?.dish_image?.m || null,
    category: currentData?.category_id || '',
    cooking_time: currentData?.cooking_time || 1,
    weight: currentData?.weight ? String(currentData?.weight) : '0',
    price: currentData?.price ? addComma(currentData?.price) : '0',
    kcal: String(currentData?.kcal ?? 0),
    nutritional_values: {
      protein: String(currentData?.nutritional_values?.protein ?? 0),
      fat: String(currentData?.nutritional_values?.fat ?? 0),
      carbohydrates: String(currentData?.nutritional_values?.carbohydrates ?? 0),
    },
    is_main: currentData?.is_main || false,
    createIngredient: [],
    weights:
      Array.isArray(currentData?.weights) &&
      currentData.weights.length === 1 &&
      currentData.weights[0] === 0
        ? []
        : currentData?.weights?.map((weight) => ({ value: String(weight) })) || [],
    merchantType: currentData?.merchantType || 'ФОП',
  };
}

// ----------------------------------------------------------------------

export function mapPosterDish(
  currentData: IMenuPositionItem | null | undefined
): TPosterDishWithStringPrice {
  return {
    weight_flag: currentData?.posterDish?.weight_flag ?? 0,
    name: currentData?.posterDish?.name ?? '',
    description: currentData?.posterDish?.description ?? '',
    price: currentData?.posterDish?.price != null ? addComma(currentData?.posterDish?.price) : '',
    category_name: currentData?.posterDish?.category_name ?? '',
    photo: currentData?.posterDish?.photo ?? '',
  };
}

// ----------------------------------------------------------------------

export type Payload = {
  translations: Record<string, { name: string }>;
  category_id: string;
  kcal: number;
  price: number;
  dish_type: DishTypeEnum;
  hidden: 0 | 1;
  sort_order: number;
  cooking_time: number;
  weight_flag: number;
  weight: number | string;
  images: string | File | null | undefined;
  type: number;
  nutritional_values: INutritionalValues;
  ingredients: IngredientsData[];
  is_main: boolean;
  weights: string[];
  merchantType: string;
};
export function formDataPosition(payload: Payload): FormData {
  const formData = new FormData();
  formData.append('translations', JSON.stringify(payload.translations));
  formData.append('category_id', payload.category_id);
  formData.append('kcal', String(payload.kcal));
  formData.append('price', String(payload.price));
  formData.append('dish_type', payload.dish_type);
  formData.append('hidden', String(payload.hidden));
  formData.append('sort_order', String(payload.sort_order));
  formData.append('cooking_time', String(payload.cooking_time));
  formData.append('weight_flag', String(payload.weight_flag));
  formData.append('weight', String(payload.weight));
  if (payload.images) {
    if (typeof payload.images === 'string') {
      formData.append('images', payload.images);
    } else if (payload.images instanceof File) {
      formData.append('images', payload.images);
    }
  }
  formData.append('type', String(payload.type));
  formData.append('nutritional_values', JSON.stringify(payload.nutritional_values));
  formData.append('ingredients', JSON.stringify(payload.ingredients));
  formData.append('is_main', String(payload.is_main));

  formData.append('weights', String(payload.weights));

  formData.append('merchantType', String(payload.merchantType));
  return formData;
}
