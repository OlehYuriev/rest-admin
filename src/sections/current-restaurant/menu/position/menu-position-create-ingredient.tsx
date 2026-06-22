import type { ICreateIngredient } from 'src/types/menu-position';
import type { ITranslationsLanguages } from 'src/constants/translations-languages';

import { useState } from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import { Card, CardHeader } from '@mui/material';

import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import { Iconify } from 'src/components/iconify';

import { MenuPositionCreateIngredientItem } from './menu-position-create-ingredient-item';

type ICreateIngredientType = {
  createIngredient: ICreateIngredient[];
};
export function MenuPositionCreateIngredient() {
  const { control } = useFormContext<ICreateIngredientType>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'createIngredient',
  });

  const [nameLanguages, setNameLanguages] = useState(fields.map(() => TRANSLATION_LANGUAGES[0]));

  const handleAdd = () => {
    append({
      kcal: 0,
      nutritional_values: { protein: 0, fat: 0, carbohydrates: 0 },
      translations: TRANSLATION_LANGUAGES.reduce(
        (acc, lang) => {
          acc[lang.code] = { name: '' };
          return acc;
        },
        {} as Record<string, { name: string }>
      ),
      weight: 100,
    });
    setNameLanguages((prev) => [...prev, TRANSLATION_LANGUAGES[0]]);
  };
  const handleRemove = (index: number) => {
    remove(index);
    setNameLanguages((prev) => prev.filter((_, i) => i !== index));
  };
  const handleLanguageChange = (index: number, language: ITranslationsLanguages) => {
    setNameLanguages((prev) => prev.map((lang, i) => (i === index ? language : lang)));
  };
  return (
    <Card>
      <CardHeader title="Додати інгредієнт" subheader="Додайте інгредієнт та заповніть всі поля" />
      <Box sx={{ p: 3 }}>
        <Divider sx={{ mb: 3 }} />
        <Stack divider={<Divider flexItem sx={{ borderStyle: 'dashed' }} />} spacing={3}>
          {fields.map((item, index) => (
            <MenuPositionCreateIngredientItem
              key={item.id}
              index={index}
              nameLanguages={nameLanguages}
              handleRemove={handleRemove}
              handleLanguageChange={handleLanguageChange}
            />
          ))}
        </Stack>

        <Divider sx={{ my: 3, borderStyle: 'dashed' }} />
        <Stack
          spacing={3}
          direction={{ xs: 'column', md: 'row' }}
          alignItems={{ xs: 'flex-end', md: 'center' }}
        >
          <Button
            color="primary"
            startIcon={<Iconify icon="mingcute:add-line" />}
            onClick={handleAdd}
            sx={{ flexShrink: 0 }}
          >
            Додати інгредієнт
          </Button>
        </Stack>
      </Box>
    </Card>
  );
}
