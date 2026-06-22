import type { IMenuCategoryItem } from 'src/types/menu-category';

import { z as zod } from 'zod';

import { weekDays } from '../constants';

export type CategorySchemaType = zod.infer<ReturnType<typeof CategorySchema>>;

function isDuplicateCategoryName(value: string, categories: IMenuCategoryItem[] | null) {
  if (value === undefined || value === null || value.trim() === '') {
    return true;
  }

  const isDuplicate = categories?.some((category: IMenuCategoryItem) =>
    Object.keys(category.translations).some((lang) => {
      const name = category.translations[lang]?.name;

      return name && typeof name === 'string' && name.toLowerCase() === value.toLowerCase();
    })
  );

  return !isDuplicate;
}

const translationSchema = (categories: IMenuCategoryItem[] | null) =>
  zod.object({
    name: zod
      .string()
      .trim()
      .min(1, { message: "Назва обов'язкова" })
      .refine((value) => isDuplicateCategoryName(value, categories), {
        message: 'Це ім’я вже існує в категоріях!',
      }),
  });

const translationSchemaOptional = (categories: IMenuCategoryItem[] | null) =>
  zod.object({
    name: zod
      .string()
      .trim()
      .refine((value) => isDuplicateCategoryName(value, categories), {
        message: 'Це ім’я вже існує в категоріях!',
      }),
  });

export const CategorySchema = (categories: IMenuCategoryItem[] | null) =>
  zod.object({
    translations: zod.object({
      ua: translationSchema(categories),
      en: translationSchemaOptional(categories),
    }),

    priority: zod.string().min(1, { message: "Порядок сортування обов'язковий" }),
  });

// ----------------------------------------------------------------------

export type CategoryTimeSettingsSchemaType = zod.infer<
  ReturnType<typeof CategoryTimeSettingsSchema>
>;

const daysSchema = zod.object(
  Object.fromEntries(weekDays.map((d) => [d, zod.boolean()])) as Record<
    (typeof weekDays)[number],
    zod.ZodBoolean
  >
);

export const CategoryTimeSettingsSchema = () =>
  zod.object({
    name: zod.string(),
    daysOfWeek: daysSchema,
    scheduleType: zod.enum(['show_only', 'hide_during'], {
      required_error: 'Потрібно обрати тип',
    }),
    work_schedule: zod
      .object({
        startTime: zod.string(),
        endTime: zod.string(),
      })
      .superRefine(({ startTime, endTime }, ctx) => {
        const hasStart = Boolean(startTime);
        const hasEnd = Boolean(endTime);

        if (!hasStart && !hasEnd) {
          ['startTime', 'endTime'].forEach((field) =>
            ctx.addIssue({
              code: 'custom',
              path: [field],
              message: 'Поле повинно бути заповнено',
            })
          );
          return;
        }

        if (!hasStart || !hasEnd) {
          ctx.addIssue({
            code: 'custom',
            path: [!hasStart ? 'startTime' : 'endTime'],
            message: 'Поле повинно бути заповнено',
          });
          return;
        }

        const timeToMinutes = (time: string) => {
          const [hours, minutes] = time.split(':').map(Number);
          return hours * 60 + minutes;
        };

        if (timeToMinutes(endTime) <= timeToMinutes(startTime)) {
          ctx.addIssue({
            code: 'custom',
            path: ['endTime'],
            message: 'Час закриття має бути пізніше',
          });
        }
      }),
  });
