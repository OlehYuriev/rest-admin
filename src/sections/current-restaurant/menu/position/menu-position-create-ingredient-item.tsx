import type { ICreateIngredient } from 'src/types/menu-position';
import type { ITranslationsLanguages } from 'src/constants/translations-languages';

import { useFormContext } from 'react-hook-form';

import { Box, Stack, Button, Typography, InputAdornment } from '@mui/material';

import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import { Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { LanguagesTabs } from 'src/components/languages-tabs';

type ICreateIngredientType = {
  createIngredient: ICreateIngredient[];
};
type ICreateIngredientTypes = {
  index: number;
  nameLanguages: ITranslationsLanguages[];
  handleRemove: (index: number) => void;
  handleLanguageChange: (index: number, language: ITranslationsLanguages) => void;
};
export function MenuPositionCreateIngredientItem({
  index,
  nameLanguages,
  handleRemove,
  handleLanguageChange,
}: ICreateIngredientTypes) {
  const { formState } = useFormContext<ICreateIngredientType>();

  return (
    <Stack alignItems="flex-start" spacing={1.5}>
      <LanguagesTabs
        name={nameLanguages[index]}
        setName={(language: ITranslationsLanguages) => handleLanguageChange(index, language)}
      />
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ width: 1 }}>
        {TRANSLATION_LANGUAGES.map(
          (tab) =>
            nameLanguages[index].code === tab.code && (
              <Box key={tab.id} sx={{ width: 1 }}>
                <Field.Text
                  InputLabelProps={{ shrink: true }}
                  name={`createIngredient[${index}].translations.${tab.code}.name`}
                  label={`Назва інгредієнту (${tab.language})`}
                  sx={{
                    '& .MuiInputBase-input ': {
                      pt: 1,
                      pb: 1,
                    },
                  }}
                />

                {TRANSLATION_LANGUAGES.map(
                  (otherTab) =>
                    otherTab.code !== tab.code &&
                    formState.errors.createIngredient?.[index]?.translations?.[otherTab.code]
                      ?.name && (
                      <Typography color="error" variant="body2" key={otherTab.id}>
                        Поле для {otherTab.language} не заповнене.
                      </Typography>
                    )
                )}
              </Box>
            )
        )}
        <Field.Text
          size="small"
          type="number"
          name={`createIngredient[${index}].weight`}
          label="Кількість"
          disabled
          InputLabelProps={{ shrink: true }}
          sx={{ maxWidth: { md: 160 } }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="start">
                <Box sx={{ typography: 'subtitle2', color: 'text.disabled' }}>гр.</Box>
              </InputAdornment>
            ),
          }}
        />
        <Field.Text
          size="small"
          type="number"
          name={`createIngredient[${index}].kcal`}
          label="К"
          placeholder="0.00"
          sx={{ maxWidth: { md: 96 } }}
        />
        <Field.Text
          size="small"
          type="number"
          name={`createIngredient[${index}].nutritional_values.protein`}
          label="Б"
          placeholder="0.00"
          sx={{ maxWidth: { md: 96 } }}
        />
        <Field.Text
          size="small"
          type="number"
          name={`createIngredient[${index}].nutritional_values.fat`}
          label="Ж"
          placeholder="0.00"
          sx={{ maxWidth: { md: 96 } }}
        />
        <Field.Text
          size="small"
          type="number"
          name={`createIngredient[${index}].nutritional_values.carbohydrates`}
          label="В"
          placeholder="0.00"
          sx={{ maxWidth: { md: 96 } }}
        />
        <Button
          size="small"
          color="error"
          startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
          onClick={() => handleRemove(index)}
          sx={{ minWidth: 'auto' }}
        >
          Видалити
        </Button>
      </Stack>
    </Stack>
  );
}
