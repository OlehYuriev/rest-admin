import type { SyntheticEvent } from 'react';
import type { IngredientWithWeight } from 'src/types/menu-position';

import { useFormContext } from 'react-hook-form';

import Box from '@mui/material/Box';
import { Chip } from '@mui/material';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';

import { Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';

type Props = {
  index: number;

  ingredients: IngredientWithWeight[];
  handleRemove: (index: number) => void;
  handleChangeQuantity: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    index: number
  ) => void;
};
export function IngredientItem({ index, ingredients, handleChangeQuantity, handleRemove }: Props) {
  const { setValue, watch } = useFormContext();

  const values = watch('ingredients');
  function selectedIngredients(
    _: SyntheticEvent,
    newInputValue: Omit<IngredientWithWeight, 'weight'>
  ) {
    const selectedIngredient = ingredients.find(
      (ingredientItem: IngredientWithWeight) => ingredientItem?.id === newInputValue?.id
    );
    const { weight }: { weight: number } = values[index];

    if (selectedIngredient) {
      setValue(`ingredients[${index}].ingredient`, selectedIngredient);

      const kcal = selectedIngredient.kcal ?? 0;
      const protein = selectedIngredient.nutritional_values?.protein ?? 0;
      const fat = selectedIngredient.nutritional_values?.fat ?? 0;
      const carbohydrates = selectedIngredient.nutritional_values?.carbohydrates ?? 0;

      setValue(`ingredients[${index}].ingredient.kcal`, (kcal * weight) / 100);
      setValue(
        `ingredients[${index}].ingredient.nutritional_values.protein`,
        (protein * weight) / 100
      );
      setValue(`ingredients[${index}].ingredient.nutritional_values.fat`, (fat * weight) / 100);
      setValue(
        `ingredients[${index}].ingredient.nutritional_values.carbohydrates`,
        (carbohydrates * weight) / 100
      );
    } else {
      setValue(`ingredients[${index}].ingredient`, null);
    }
  }
  return (
    <Stack alignItems="flex-end" spacing={1.5}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ width: 1 }}>
        <Field.Autocomplete
          name={`ingredients[${index}].ingredient`}
          placeholder="Додаткові параметри"
          sx={{ width: { md: 1 }, '& .MuiInputBase-root': { pt: 0, pb: 0 } }}
          disableCloseOnSelect
          options={ingredients || []}
          getOptionLabel={(option) => option.translations?.ua?.name || ''}
          isOptionEqualToValue={(option, value) => {
            if (option.id && value?.id) {
              return option.id === value.id;
            }
            return option.kcal === value.kcal;
          }}
          renderOption={(props, option) => (
            <li {...props} key={option.id}>
              {option.translations?.ua?.name || ''}
            </li>
          )}
          renderTags={(selected) =>
            selected.map((option) => (
              <Chip
                key={option.id}
                label={option.translations?.ua?.name || ''}
                size="small"
                color="info"
                variant="soft"
              />
            ))
          }
          onChange={(_, newInputValue) => {
            selectedIngredients(_, newInputValue);
          }}
        />
        <Field.Text
          size="small"
          type="number"
          name={`ingredients[${index}].weight`}
          label="Кількість"
          placeholder="0"
          onChange={(event) => handleChangeQuantity(event, index)}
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
          disabled
          size="small"
          type="number"
          name={`ingredients[${index}].ingredient.kcal`}
          label="К"
          placeholder="0.00"
          sx={{ maxWidth: { md: 96 } }}
        />
        <Field.Text
          disabled
          size="small"
          type="number"
          name={`ingredients[${index}].ingredient.nutritional_values.protein`}
          label="Б"
          placeholder="0.00"
          sx={{ maxWidth: { md: 96 } }}
        />{' '}
        <Field.Text
          disabled
          size="small"
          type="number"
          name={`ingredients[${index}].ingredient.nutritional_values.fat`}
          label="Ж"
          placeholder="0.00"
          sx={{ maxWidth: { md: 96 } }}
        />{' '}
        <Field.Text
          disabled
          size="small"
          type="number"
          name={`ingredients[${index}].ingredient.nutritional_values.carbohydrates`}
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
