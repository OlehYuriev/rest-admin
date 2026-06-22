import type { IImageWithId } from 'src/types/image';

import { z as zod } from 'zod';

export type ZoneQuickEditSchemaType = zod.infer<typeof ZoneQuickEditSchema>;

const translationSchema = zod.object({
  name: zod.string().trim().min(1, { message: "Назва обов'язкова" }),
});

const translationSchemaOptional = zod.object({
  name: zod.string().trim(),
});

// ----------------------------------------------------------------------

export const ZoneQuickEditSchema = zod.object({
  translations: zod.object({
    ua: translationSchema,
    en: translationSchemaOptional,
  }),
  width: zod.number().min(1, { message: "Ширина залу обов'язкова і повинна бути більше 0" }),
  length: zod.number().min(1, { message: "Довжина залу обов'язкова і повинна бути більше 0" }),
  sort_order: zod.string().min(1, { message: "Порядок сортування обов'язковий" }),
  is_hidden: zod.boolean(),
});

// ----------------------------------------------------------------------

export type TableQuickEditSchemaType = zod.infer<typeof TableQuickEditSchema>;

export const TableQuickEditSchema = zod.object({
  translations: zod.object({
    ua: translationSchema,
    en: translationSchemaOptional,
  }),

  min_seats: zod.number().min(1, { message: "Кількість людей обов'язкова" }),
  max_seats: zod.string().min(1, { message: "Додаткова кількість людей обов'язкова" }),

  images: zod.array(zod.custom<IImageWithId>()).refine((data) => !data || data.length <= 4, {
    message: 'Повинно бути максимум 4 зображення!',
  }),

  shape: zod.string().min(1, { message: "Поле обов'язкове" }),
  hidden: zod.boolean(),
});
