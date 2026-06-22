import { z as zod } from 'zod';
import { isValidPhoneNumber } from 'react-phone-number-input/input';

export type ReservationSchemaType = zod.infer<typeof ReservationSchema>;

export const ReservationSchema = zod.object({
  title: zod
    .string()
    .trim()
    .min(1, { message: "Ім'я обов'язкове" })
    .max(100, { message: "Завелике ім'я" }),
  phone: zod
    .string()
    .optional()
    .refine((data) => !data || isValidPhoneNumber(data), {
      message: 'Введіть правильний номер або залиште пустим!',
    }),
  status: zod.enum(['pre_order', 'active', 'canceled', 'finished', 'archived'], {
    message: "Статус обов'язково",
  }),

  table: zod.string().min(1, { message: "Стіл обов'язково" }),
  zone: zod.string().min(1, { message: "Зал обов'язково" }),
  guests: zod.string().min(1, { message: "Поле обов'язково" }),

  description: zod.string().trim().optional(),
  start: zod.union([zod.string(), zod.number()]).refine((value) => new Date(value) > new Date(), {
    message: 'Час має бути у майбутньому',
  }),
  end: zod.string().min(1, { message: "Поле обов'язково" }),
});
