import { formatNumberLocale } from 'src/locales';

// ----------------------------------------------------------------------

/*
 * Locales code
 * https://gist.github.com/raushankrjha/d1c7e35cf87e69aa8b4208a8171a8416
 */

export type InputNumberValue = string | number | null | undefined;

type Options = Intl.NumberFormatOptions | undefined;

const DEFAULT_LOCALE = { code: 'en-US', currency: 'USD' };

function processInput(inputValue: InputNumberValue): number | null {
  if (inputValue == null || Number.isNaN(inputValue)) return null;
  return Number(inputValue);
}

// ----------------------------------------------------------------------

export function fNumber(inputValue: InputNumberValue, options?: Options) {
  const locale = formatNumberLocale() || DEFAULT_LOCALE;

  const number = processInput(inputValue);
  if (number === null) return '';

  const fm = new Intl.NumberFormat(locale.code, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
    ...options,
  }).format(number);

  return fm;
}

// ----------------------------------------------------------------------

export function fCurrency(inputValue: InputNumberValue, options?: Options) {
  const locale = formatNumberLocale() || DEFAULT_LOCALE;

  const number = processInput(inputValue);
  if (number === null) return '';

  const fm = new Intl.NumberFormat(locale.code, {
    style: 'currency',
    currency: locale.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
    ...options,
  }).format(number);

  return fm;
}

// ----------------------------------------------------------------------

export function fPercent(inputValue: InputNumberValue, options?: Options) {
  const locale = formatNumberLocale() || DEFAULT_LOCALE;

  const number = processInput(inputValue);
  if (number === null) return '';

  const fm = new Intl.NumberFormat(locale.code, {
    style: 'percent',
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
    ...options,
  }).format(number / 100);

  return fm;
}

// ----------------------------------------------------------------------

export function fShortenNumber(inputValue: InputNumberValue, options?: Options) {
  const locale = formatNumberLocale() || DEFAULT_LOCALE;

  const number = processInput(inputValue);
  if (number === null) return '';

  const fm = new Intl.NumberFormat(locale.code, {
    notation: 'compact',
    maximumFractionDigits: 2,
    ...options,
  }).format(number);

  return fm.replace(/[A-Z]/g, (match) => match.toLowerCase());
}

// ----------------------------------------------------------------------

export function fData(inputValue: InputNumberValue) {
  const number = processInput(inputValue);
  if (number === null || number === 0) return '0 bytes';

  const units = ['bytes', 'Kb', 'Mb', 'Gb', 'Tb', 'Pb', 'Eb', 'Zb', 'Yb'];
  const decimal = 2;
  const baseValue = 1024;

  const index = Math.floor(Math.log(number) / Math.log(baseValue));
  const fm = `${parseFloat((number / baseValue ** index).toFixed(decimal))} ${units[index]}`;

  return fm;
}

// ----------------------------------------------------------------------

export const limitToNumericInput = (
  e: React.FormEvent<HTMLDivElement>,
  limit: number,
  allowDotAfterZero = false,
  dotNumberAfterZero = 2
) => {
  const input = e.target as HTMLInputElement;
  let { value } = input;

  if (allowDotAfterZero) {
    // Видаляємо всі символи, окрім цифр і крапки
    value = value.replace(/[^0-9.]/g, '');

    // Залишаємо лише першу крапку
    const firstDotIndex = value.indexOf('.');
    if (firstDotIndex !== -1) {
      const integerPart = value.slice(0, firstDotIndex).slice(0, limit);
      const decimalPart = value.slice(firstDotIndex + 1).slice(0, dotNumberAfterZero);
      value = `${integerPart}.${decimalPart}`;
    } else {
      // Якщо крапки немає — обмежуємо тільки цілу частину
      value = value.slice(0, limit);
    }

    // Видаляємо початковий нуль, якщо після нього не крапка
    if (value.length > 1 && value[0] === '0' && value[1] !== '.') {
      value = value.slice(1);
    }
  } else {
    // Лише цифри, без крапки
    value = value.replace(/[^0-9]/g, '').slice(0, limit);

    if (value.length > 1 && value[0] === '0') {
      value = value.slice(1);
    }
  }

  input.value = value;
};

// ----------------------------------------------------------------------

export function addComma(number: number) {
  const str = number.toString();
  if (str.length < 3) {
    return `0,${str}`.replace(/0$/, '');
  }
  return `${str.slice(0, -2)},${str.slice(-2)}`;
}

// ----------------------------------------------------------------------

export function formatNumberWithComma(str: string) {
  if (!str.includes(',')) {
    return `${str},00`;
  }

  const [integerPart, decimalPart] = str.split(',');

  if (decimalPart.length === 1) {
    return `${integerPart},${decimalPart}0`;
  }

  return str;
}

// ----------------------------------------------------------------------

export function removeComma(str: string): number {
  return parseInt(str.replace(',', ''), 10);
}
