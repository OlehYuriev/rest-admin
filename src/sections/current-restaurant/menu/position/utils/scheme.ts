import type { IMenuCategoryItem } from 'src/types/menu-category';

import { z as zod } from 'zod';

import { DishTypeEnum } from 'src/types/menu-position';

export type NewIngredientSchemaType = zod.infer<ReturnType<typeof NewIngredientSchema>>;

const translationSchema = zod.object({
  name: zod.string().trim().min(1, { message: "Назва обов'язкова" }),
  description: zod.string().trim(),
});

const translationSchemaOptional = zod.object({
  name: zod.string().trim(),
  description: zod.string().trim(),
});

// ----------------------------------------------------------------------

const commonSchemaNoValidation = {
  translations: zod.object({
    ua: translationSchemaOptional,
    en: translationSchemaOptional,
  }),
  category: zod.string(),
  cooking_time: zod.number(),
  price: zod.string().trim(),
};

const commonSchemaValidation = {
  translations: zod.object({
    ua: translationSchema,
    en: translationSchemaOptional,
  }),
  category: zod.string().min(1, { message: "Категорія обов'язкова" }),
  cooking_time: zod.number().min(1, { message: "Час обов'язково" }),
  price: zod.string().trim().min(1, { message: "Ціна обов'язкова" }),
};

export const NewIngredientSchema = <T extends boolean>(isChecked: T) =>
  zod.object({
    ...(isChecked ? commonSchemaValidation : commonSchemaNoValidation),

    kcal: zod.string(),
    is_main: zod.boolean(),
    nutritional_values: zod.object({
      protein: zod.string(),
      fat: zod.string(),
      carbohydrates: zod.string(),
    }),
    dish_image: zod.union([zod.instanceof(File), zod.string(), zod.null()]).optional(),
    ingredients: zod.array(
      zod.object({
        weight: zod.number(),
        ingredient: zod
          .object({
            id: zod.string(),
            kcal: zod.number(),
            nutritional_values: zod.object({
              protein: zod.number(),
              fat: zod.number(),
              carbohydrates: zod.number(),
            }),
            translations: zod.record(zod.object({ name: zod.string() })),
          })

          .nullable()
          .refine((ingredient) => ingredient !== null, {
            message: 'Видаліть або треба оберіть інгредієнт який існує',
          }),
      })
    ),
    dish_type: zod.enum(Object.values(DishTypeEnum) as [DishTypeEnum, ...DishTypeEnum[]]),
    merchantType: zod.enum(['ФОП', 'ТОВ']),
    createIngredient: zod
      .array(
        zod.object({
          weight: zod.number().min(1, { message: "Вага обов'язкова" }),
          kcal: zod.number().min(1, { message: "Калорії обов'язкові" }),
          nutritional_values: zod.object({
            protein: zod.number().min(1, { message: "Білки обов'язкові" }),
            fat: zod.number().min(1, { message: "Жири обов'язкові" }),
            carbohydrates: zod.number().min(1, { message: "Вуглеводи обов'язкові" }),
          }),

          translations: zod.record(
            zod.object({
              name: zod.string().trim().min(1, { message: "Назва обов'язкова" }),
            })
          ),
        })
      )
      .refine(
        (items) =>
          items.length === 0 ||
          items.every((item) =>
            Object.values(item).every((value) => value !== null && value !== undefined)
          ),
        {
          message: 'Якщо додаєте інгредієнт, всі поля повинні бути заповнені',
        }
      ),
    weight: zod.string(),
    weights: zod.array(
      zod.object({
        value: zod.string().min(1, 'Обовʼязково'),
      })
    ),
  });

// ----------------------------------------------------------------------

export type ChangeCategoryQuickEditSchemaType = zod.infer<
  ReturnType<typeof ChangeCategoryQuickEditSchema>
>;

export const ChangeCategoryQuickEditSchema = (categories: IMenuCategoryItem[]) =>
  zod.object({
    category: zod.string().min(1, { message: "Категорія обов'язкова" }),
  });

// ----------------------------------------------------------------------

export type ChangeHiddenQuickEditSchemaType = zod.infer<typeof ChangeHiddenQuickEditSchema>;

export const ChangeHiddenQuickEditSchema = zod.object({
  hidden: zod.string().min(1, { message: 'Сховайте або опублікуйте' }),
});

// ----------------------------------------------------------------------

export type ChangeFOPTOVQuickEditSchemaType = zod.infer<typeof ChangeFOPTOVQuickEditSchema>;

export const ChangeFOPTOVQuickEditSchema = zod.object({
  type: zod.string().min(1, { message: 'ФОП або ТОВ' }),
});
