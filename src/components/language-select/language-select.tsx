import { useFormContext } from 'react-hook-form';

import { MenuItem } from '@mui/material';

import { useTranslate } from 'src/locales';
import { type LanguageCode, TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import { Field } from '../hook-form';

type ISelectArray = {
  value: string;
  translations: Record<LanguageCode, string>;
};
type Props = {
  name: string;
  label: string;
  valueName: string;
  selectArray: ISelectArray[];
};
export function LanguageSelect({ name, selectArray, label, valueName }: Props) {
  const { currentLang } = useTranslate();
  const { setValue } = useFormContext();

  return (
    <>
      {' '}
      <Field.Select
        name={name}
        label={label}
        onChange={(e) => {
          const selectedValue = e.target.value;

          TRANSLATION_LANGUAGES.forEach((_, langIndex) => {
            const translation = selectArray.find((item) => item.value === selectedValue)
              ?.translations[TRANSLATION_LANGUAGES[langIndex].code as LanguageCode];
            setValue(`translations.${langIndex}.${valueName}`, translation || selectedValue);
          });
        }}
      >
        {selectArray.map((item) => (
          <MenuItem key={item.value} value={item.value}>
            {item.translations[currentLang.value as LanguageCode] || item.value}
          </MenuItem>
        ))}
      </Field.Select>
    </>
  );
}
