import type { IImages } from 'src/types/about-general-info';

import { z as zod } from 'zod';
import { isValidPhoneNumber } from 'react-phone-number-input';

import { schemaHelper } from 'src/components/hook-form';

import { maxFiles } from '../constant';

export type GeneralInfoSchemaType = zod.infer<ReturnType<typeof GeneralInfoSchema>>;

// ----------------------------------------------------------------------

const translationSchema = zod.object({
  name: zod.string().trim().min(1, { message: "Назва обов'язкова" }),
  description: zod.string().trim().min(1, { message: "Опис обов'язково" }),
});

const translationSchemaOptional = zod.object({
  name: zod.string().trim(),
  description: zod.string().trim(),
});

const adressSchema = zod.object({
  city: zod.string().trim().min(1, { message: "Місто обов'язкове" }),
  street: zod.string().trim().min(1, { message: "Вулиця обов'язково" }),
});

const adressSchemaOptional = zod.object({
  city: zod.string().trim(),
  street: zod.string().trim(),
});
// ----------------------------------------------------------------------

const commonSchemaNoValidation = {
  logo: zod.union([zod.instanceof(File), zod.string(), zod.null()]).optional(),
  translations: zod.object({
    ua: translationSchemaOptional,
    en: translationSchemaOptional, // теперь необязательный и допускает частичное заполнение
  }),
  images: zod.array(zod.custom<IImages>()).refine((data) => !data || data.length <= maxFiles, {
    message: 'Повинно бути максимум 7 зображень!',
  }),

  restaurant_tags: zod.array(
    zod.object({
      id: zod.string(),
    })
  ),
  type: zod.string(),

  address: zod.object({
    latitude: zod.string(),
    longitude: zod.string(),

    google_maps_link: zod.string().trim(),
    translations: zod.object({
      ua: adressSchemaOptional,
      en: adressSchemaOptional,
    }),
  }),

  phone: zod.string().refine((data) => !data || isValidPhoneNumber(data), {
    message: 'Введіть правильний номер або залиште пустим!',
  }),
};

// ----------------------------------------------------------------------

const commonSchemaValidation = {
  logo: schemaHelper.file({ message: { required_error: "Фото обов'язкове" } }),
  translations: zod.object({
    ua: translationSchema,
    en: translationSchemaOptional,
  }),
  images: schemaHelper
    .files<IImages>({
      message: { required_error: "Зображення обов'язково" },
    })
    .refine((data) => data.length <= maxFiles, {
      message: 'Повинно бути максимум 7 зображень!',
    }),

  restaurant_tags: zod
    .array(
      zod.object({
        id: zod.string().min(1, { message: "ID тега є обов'язковим" }),
      })
    )
    .min(1, { message: 'Мінімум один тег має бути вибраний' }),
  type: zod.string().min(1, { message: "Тип обов'язково" }),

  address: zod.object({
    latitude: zod.string().min(1, { message: "Координати обов'язково" }),
    longitude: zod.string().min(1, { message: "Координати обов'язково" }),

    google_maps_link: zod
      .string()
      .trim()
      .min(1, { message: "Посилання на google map обов'язкове" }),
    translations: zod.object({
      ua: adressSchema,
      en: adressSchemaOptional,
    }),
  }),

  phone: schemaHelper.phoneNumber({ isValidPhoneNumber }),
};

// ----------------------------------------------------------------------

export const GeneralInfoSchema = <T extends boolean>(isChecked: T) =>
  zod.object({
    ...(isChecked ? commonSchemaValidation : commonSchemaNoValidation),
    preorder_allow_days: zod.number().min(0, { message: "Попереднє замовлення обов'язково" }),
    wifi: zod.object({
      name: zod.string().trim(),
      password: zod.string().trim(),
    }),
    work_schedule: zod.array(
      zod
        .object({
          openTime: zod.string(),
          closeTime: zod.string(),
          is_closed: zod.boolean(),
        })
        .superRefine(({ openTime, closeTime, is_closed }, ctx) => {
          if (is_closed) {
            // ✅ выходной — можно оставлять пустым
            return;
          }

          // если рабочий день, проверяем
          if (!openTime || !closeTime) {
            ctx.addIssue({
              code: 'custom',
              path: ['closeTime'],
              message: 'Обидва поля мають бути заповнені',
            });
            return;
          }

          const timeToMinutes = (time: string) => {
            const [hours, minutes] = time.split(':').map(Number);
            return hours * 60 + minutes;
          };

          if (timeToMinutes(closeTime) <= timeToMinutes(openTime)) {
            ctx.addIssue({
              code: 'custom',
              path: ['closeTime'],
              message: 'Час закриття має бути пізніше',
            });
          }
        })
    ),
    workingInBlackout: zod.boolean(),
    is_reservation_available: zod.boolean().optional(),
    is_published: zod.boolean().optional(),
    social: zod.object({
      facebook: zod
        .string()
        .trim()
        .refine((val) => val === '' || val.startsWith('https://www.facebook.com/'), {
          message: 'Посилання повинно починатися з https://www.facebook.com/',
        }),
      instagram: zod
        .string()
        .trim()
        .refine((val) => val === '' || val.startsWith('https://www.instagram.com/'), {
          message: 'Посилання повинно починатися з https://www.instagram.com/',
        }),
      tiktok: zod
        .string()
        .trim()
        .refine((val) => val === '' || val.startsWith('https://www.tiktok.com/'), {
          message: 'Посилання повинно починатися з https://www.tiktok.com/',
        }),
      google: zod.string().trim(),
      ourSite: zod.string().trim(),
    }),
  });
