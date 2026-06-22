import { z as zod } from 'zod';
import { isValidPhoneNumber } from 'react-phone-number-input/input';

import { schemaHelper } from 'src/components/hook-form';

export const mistakeCard = 'Картка повинна бути 16 цифр';
export type EmployeeQuickEditSchemaType = zod.infer<typeof EmployeeQuickEditSchema>;

export const EmployeeQuickEditSchema = zod.object({
  name: zod.string().trim().min(1, { message: "Ім'я обов'язкове" }),
  avatar: zod.union([zod.instanceof(File), zod.string(), zod.null()]).optional(),
  phone: schemaHelper.phoneNumber({ isValidPhoneNumber }),
  externalRoleName: zod.string(),
  isDefaultForPoster: zod.boolean(),
  status: zod.boolean(),
});

// ----------------------------------------------------------------------

export type NewEditEmployeeRoleSchemaType = zod.infer<typeof NewEditEmployeeRoleSchema>;

export const NewEditEmployeeRoleSchema = zod.object({
  role: zod.string().min(1, { message: "Назва обов'язкова" }),
  position_status: zod.enum(['active', 'blocked'], {
    errorMap: () => ({ message: 'Статус повинен бути "Активна" або "Заблокована"' }),
  }),
});
