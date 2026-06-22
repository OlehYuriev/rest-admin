import { ErrorCode } from 'react-dropzone';

export const errorMessages: Record<ErrorCode, string> = {
  [ErrorCode.FileInvalidType]: 'Неприпустимий тип файлу. Дозволені тільки зображення.',
  [ErrorCode.FileTooLarge]: 'Файл завеликий. Завантажте менший файл.',
  [ErrorCode.FileTooSmall]: 'Файл замалий. Завантажте більший файл.',
  [ErrorCode.TooManyFiles]: 'Занадто багато файлів. Завантажте менше.',
};

export function getErrorMessage(code: ErrorCode): string {
  return errorMessages[code] || 'Сталася невідома помилка';
}
