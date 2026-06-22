export interface ITranslationsLanguages {
  id: string;
  language: string;
  code: LanguageCode;
  countryCode: string;
}
export type LanguageCode = 'ua' | 'en';

export const TRANSLATION_LANGUAGES: ITranslationsLanguages[] = [
  { id: '1', language: 'Українська', code: 'ua', countryCode: 'UA' },
  { id: '2', language: 'English', code: 'en', countryCode: 'GB' },
];
