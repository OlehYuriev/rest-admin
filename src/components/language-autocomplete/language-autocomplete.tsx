import { useFormContext } from 'react-hook-form';
import { useState, useEffect, useCallback } from 'react';

import { Chip } from '@mui/material';

import { useTranslate } from 'src/locales';
import { baseAction } from 'src/theme/core';
import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import { Field } from '../hook-form';

interface Translations {
  ua: string;
  en: string;
}

interface Tag {
  translations: Translations;
  value: string;
}

type Props = {
  name: string;
  label: string;
  tags: Tag[];
  valueName: string;
};
export function LanguageAutocomplete({ name, label, tags, valueName }: Props) {
  const { currentLang } = useTranslate();
  const { setValue, getValues } = useFormContext();
  const selectedValues = getValues(name);
  const [selectedTags, setSelectedTags] = useState<Tag[]>([]);

  useEffect(() => {
    // Обновляем выбранные теги на основе текущего языка
    const currentLanguageTags = selectedValues.map((value: string | Tag) => {
      const tag = tags.find(
        (item) =>
          item.translations[currentLang.value as keyof Translations] === value ||
          item.value === value
      );
      return tag || value; // Возвращаем найденный тег или само значение
    });

    setSelectedTags(currentLanguageTags);
  }, [currentLang.value, selectedValues, tags]);

  const handleChange = useCallback(
    (event: React.SyntheticEvent, value: Tag[]) => {
      const localeKey = currentLang.value as keyof Translations;
      // Встановлюємо унікальні значення
      const uniqueValues = Array.from(
        new Set(
          value.map((v: string | Tag) => (typeof v === 'string' ? v : v.translations[localeKey]))
        )
      );

      // Створюємо об'єкт для зберігання тегів на різних мовах
      const tagsByLanguage: { [key: string]: string[] } = {}; // Об'єкт для зберігання тегів

      TRANSLATION_LANGUAGES.forEach((lang) => {
        tagsByLanguage[lang.code] = []; // Ініціалізуємо масив тегів для кожної мови
      });

      // Збираємо теги, використовуючи forEach
      uniqueValues.forEach((selectedValue) => {
        TRANSLATION_LANGUAGES.forEach((lang) => {
          // Знаходимо тег в масиві _tags за значенням
          const tag = tags.find(
            (item) =>
              item.value === selectedValue ||
              item.translations.ua === selectedValue ||
              item.translations.en === selectedValue
          );

          if (tag) {
            // Якщо тег знайдено, додаємо переклади
            tagsByLanguage[lang.code].push(tag.translations[lang.code as keyof Translations]);
          } else {
            // Якщо тег не знайдено, додаємо саме значення
            tagsByLanguage[lang.code].push(selectedValue as keyof Translations);
          }
        });
      });

      // Логування тегів для кожної мови та встановлення їх у форму
      TRANSLATION_LANGUAGES.forEach((lang, langIndex) => {
        setValue(`translations.${langIndex}.${valueName}`, tagsByLanguage[lang.code]); // Встановлюємо значення у форму
      });
    },
    [currentLang.value, setValue, tags, valueName]
  );

  return (
    <Field.Autocomplete
      name={name}
      placeholder={label}
      multiple
      freeSolo
      disableCloseOnSelect
      options={tags}
      getOptionLabel={(option) =>
        typeof option === 'string' ? option : option.translations[currentLang.value] || option.value
      }
      renderOption={(props, option) => {
        // Проверяем, выбран ли этот пункт
        const isSelected = selectedValues.some((selected: string | Tag) =>
          typeof selected === 'string'
            ? selected === (option.translations[currentLang.value] || option.value)
            : selected.value === option.value
        );

        return (
          <li
            {...props}
            key={option.value}
            style={{
              backgroundColor: isSelected ? baseAction.selected : 'transparent',
            }}
          >
            {option.translations[currentLang.value] || option.value}
          </li>
        );
      }}
      renderTags={(selected, getTagProps) =>
        selected.map((option, index) => (
          <Chip
            {...getTagProps({ index })}
            key={option.value}
            label={
              typeof option === 'string'
                ? option
                : option.translations[currentLang.value] || option.value
            }
            size="small"
            color="info"
            variant="soft"
          />
        ))
      }
      onChange={handleChange}
      value={selectedTags}
    />
  );
}
