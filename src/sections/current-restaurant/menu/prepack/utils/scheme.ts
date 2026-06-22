import { z as zod } from 'zod';

export type NewPrepackSchemaType = zod.infer<typeof NewPrepackSchema>;

export const NewPrepackSchema = zod.object({
  translations: zod.record(
    zod.object({
      name: zod.string().trim().min(1, { message: "Назва обов'язкова" }),
    })
  ),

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
});

export type NewIngredientkSchemaType = zod.infer<typeof NewIngredientSchema>;

export const NewIngredientSchema = zod.object({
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
});
