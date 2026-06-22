import { z as zod } from 'zod';
import { isValidPhoneNumber } from 'react-phone-number-input';

import { schemaHelper } from 'src/components/hook-form';

export type NewProfilePasswordsSchemaType = zod.infer<typeof NewProfilePasswordsSchema>;

export const NewProfilePasswordsSchema = zod
  .object({
    old_password: schemaHelper.password(),
    new_password: schemaHelper.password(),
    confirm_new_password: schemaHelper.password(),
  })
  .refine((data) => data.new_password === data.confirm_new_password, {
    message: 'Паролі не співпадають',
    path: ['confirm_new_password'],
  });

// ----------------------------------------------------------------------

export type NewProfileSchemaType = zod.infer<typeof NewProfileSchema>;

export const NewProfileSchema = zod.object({
  avatar: zod.union([zod.instanceof(File), zod.string(), zod.null()]).optional(),

  name: zod.string().min(1, { message: "Ім'я обов'язкове" }),
  phone: schemaHelper.phoneNumber({ isValidPhoneNumber }),
  email: zod
    .string()
    .trim()
    .min(1, { message: "Email обов'язковий" })
    .email({ message: 'Електронна адреса має бути дійсною!' }),
});
