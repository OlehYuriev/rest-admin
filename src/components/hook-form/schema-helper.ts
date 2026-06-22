import dayjs from 'dayjs';
import { z as zod } from 'zod';

// ----------------------------------------------------------------------

type InputProps = {
  message?: {
    required_error?: string;
    invalid_type_error?: string;
  };
  minFiles?: number;
  isValidPhoneNumber?: (text: string) => boolean;
};

export const schemaHelper = {
  password: (props?: InputProps) =>
    zod
      .string({
        required_error: props?.message?.required_error ?? "Пароль є обов'язковим!",
      })
      .min(8, {
        message: props?.message?.required_error ?? 'Пароль повинен містити щонайменше 8 символів!',
      })
      .regex(/[a-zA-Z]/, {
        message: props?.message?.invalid_type_error ?? 'Пароль повинен містити хоча б одну букву!',
      })
      .regex(/\d/, {
        message: props?.message?.invalid_type_error ?? 'Пароль повинен містити хоча б одну цифру!',
      }),
  /**
   * Phone number
   * defaultValue === ''
   */
  phoneNumber: (props?: InputProps) =>
    zod
      .string({
        required_error: props?.message?.required_error ?? "Телефон обов'язковий",
        invalid_type_error: props?.message?.invalid_type_error ?? 'Неправильний номер',
      })
      .min(1, {
        message: props?.message?.required_error ?? "Телефон обов'язковий",
      })
      .refine((data) => props?.isValidPhoneNumber?.(data), {
        message: props?.message?.invalid_type_error ?? 'Неправильний номер',
      }),
  /**
   * Date
   * defaultValue === null
   */
  date: (props?: InputProps) =>
    zod.coerce
      .date()
      .nullable()
      .transform((dateString, ctx) => {
        const date = dayjs(dateString).format();

        const stringToDate = zod.string().pipe(zod.coerce.date());

        if (!dateString) {
          ctx.addIssue({
            code: zod.ZodIssueCode.custom,
            message: props?.message?.required_error ?? 'Date is required!',
          });
          return null;
        }

        if (!stringToDate.safeParse(date).success) {
          ctx.addIssue({
            code: zod.ZodIssueCode.invalid_date,
            message: props?.message?.invalid_type_error ?? 'Invalid Date!!',
          });
        }

        return date;
      })
      .pipe(zod.union([zod.number(), zod.string(), zod.date(), zod.null()])),
  /**
   * Editor
   * defaultValue === '' | <p></p>
   */
  editor: (props?: InputProps) =>
    zod.string().min(8, { message: props?.message?.required_error ?? 'Editor is required!' }),
  /**
   * Object
   * defaultValue === null
   */
  objectOrNull: <T>(props?: InputProps) =>
    zod.custom<T | null>().refine((data) => data !== null && data !== '', {
      message: props?.message?.required_error ?? 'Field is required!',
    }),
  /**
   * Boolean
   * defaultValue === false
   */
  boolean: (props?: InputProps) =>
    zod.coerce.boolean().refine((bool) => bool === true, {
      message: props?.message?.required_error ?? 'Switch is required!',
    }),
  /**
   * File
   * defaultValue === '' || null
   */
  file: (props?: InputProps) =>
    zod.custom<File | string | null>().transform((data, ctx) => {
      const hasFile = data instanceof File || (typeof data === 'string' && !!data.length);

      if (!hasFile) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          message: props?.message?.required_error ?? "Поле обов'язкове",
        });
        return null;
      }

      return data;
    }),
  /**
   * Files
   * defaultValue === []
   */

  files: <T>(props?: InputProps) =>
    zod.array(zod.custom<T>()).transform((data, ctx) => {
      const minFiles = props?.minFiles ?? 1;

      if (!data.length) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          message: props?.message?.required_error ?? "Зображення обов'язково",
        });
      } else if (data.length < minFiles) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          message: `Повинно бути мінімум ${minFiles} зображення!`,
        });
      }

      return data;
    }),
};
