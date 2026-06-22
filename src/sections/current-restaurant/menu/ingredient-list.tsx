import type {
  IIngredientItem,
  IFlatIngredientItem,
  IngredientWithWeight,
} from 'src/types/menu-position';

import { useMemo, useState, useEffect, useCallback } from 'react';
import { useWatch, useFieldArray, useFormContext } from 'react-hook-form';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import { Card, CardHeader } from '@mui/material';

import { fetchAllIngredients } from 'src/api/positions';

import { Iconify } from 'src/components/iconify';

import { IngredientItem } from './ingredient-item';

type Props = {
  title: string;
};
export function IngredientList({ title }: Props) {
  const { control, setValue } = useFormContext();

  const { fields, append, remove } = useFieldArray({ control, name: 'ingredients' });
  const [ingredients, setIngredients] = useState<IngredientWithWeight[]>([]);

  const values = useWatch({ name: 'ingredients', control });

  const fetchData = useCallback(async () => {
    try {
      const response = await fetchAllIngredients();

      setIngredients(response);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);
  // ----------------------------------------------------------------------

  const calculateTotals = useCallback(
    () =>
      values.reduce(
        (totals: IFlatIngredientItem, item: IIngredientItem) => {
          if (item.ingredient && item.ingredient.kcal) totals.kcal += Number(item.ingredient.kcal);
          if (item.ingredient && item.ingredient.nutritional_values.protein)
            totals.protein += Number(item.ingredient.nutritional_values.protein);

          if (item.ingredient && item.ingredient.nutritional_values.fat)
            totals.fat += Number(item.ingredient.nutritional_values.fat);
          if (item.ingredient && item.ingredient.nutritional_values.carbohydrates)
            totals.carbohydrates += Number(item.ingredient.nutritional_values.carbohydrates);
          if (item.ingredient && item.weight) totals.weight += Number(item.weight);
          return totals;
        },
        { kcal: 0, protein: 0, fat: 0, carbohydrates: 0, weight: 0 }
      ),
    [values]
  );

  const formattedTotals = useMemo(
    () => ({
      kcal: parseFloat(calculateTotals().kcal.toFixed(2)),
      protein: parseFloat(calculateTotals().protein.toFixed(2)),
      fat: parseFloat(calculateTotals().fat.toFixed(2)),
      carbohydrates: parseFloat(calculateTotals().carbohydrates.toFixed(2)),
      weight: parseFloat(calculateTotals().weight.toFixed(2)),
    }),
    [calculateTotals]
  );
  // ----------------------------------------------------------------------

  const handleAdd = () => {
    append({
      ingredient: {
        kcal: 0,
        nutritional_values: { protein: 0, fat: 0, carbohydrates: 0 },
        translations: { ua: { name: '' }, en: { name: '' } },
      },
      weight: 0,
    });
  };

  const handleRemove = (index: number) => {
    remove(index);
  };

  // ----------------------------------------------------------------------

  const updateNutritionalValues = useCallback(
    (index: number, quantity: number, ingredient: any) => {
      if (ingredient) {
        setValue(
          `ingredients[${index}].ingredient.kcal`,
          Number(((ingredient.kcal * quantity) / 100).toFixed(2))
        );
        setValue(
          `ingredients[${index}].ingredient.nutritional_values.protein`,
          Number(((ingredient.nutritional_values.protein * quantity) / 100).toFixed(2))
        );
        setValue(
          `ingredients[${index}].ingredient.nutritional_values.fat`,
          Number(((ingredient.nutritional_values.fat * quantity) / 100).toFixed(2))
        );
        setValue(
          `ingredients[${index}].ingredient.nutritional_values.carbohydrates`,
          Number(((ingredient.nutritional_values.carbohydrates * quantity) / 100).toFixed(2))
        );
      }
    },
    [setValue]
  );

  // ----------------------------------------------------------------------
  const handleChangeQuantity = useCallback(
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
      const newQuantity = Number(event.target.value);
      const ingredient = ingredients.find((item) => item.id === values[index].ingredient.id);

      setValue(`ingredients[${index}].weight`, newQuantity);

      updateNutritionalValues(index, newQuantity, ingredient);
    },
    [ingredients, setValue, updateNutritionalValues, values]
  );

  const renderTotal = (
    <Stack
      spacing={2}
      alignItems="flex-end"
      sx={{ mt: 3, textAlign: 'right', typography: 'body2' }}
    >
      <Stack direction="row">
        <Box sx={{ color: 'text.secondary' }}>Ккал</Box>
        <Box sx={{ width: 160, typography: 'subtitle2' }}>{formattedTotals.kcal || '-'}</Box>
      </Stack>

      <Stack direction="row">
        <Box sx={{ color: 'text.secondary' }}>Білки</Box>
        <Box sx={{ width: 160, ...(values.shipping && { color: 'error.main' }) }}>
          {formattedTotals.protein || '-'}
        </Box>
      </Stack>

      <Stack direction="row">
        <Box sx={{ color: 'text.secondary' }}>Жири</Box>
        <Box sx={{ width: 160, ...(values.discount && { color: 'error.main' }) }}>
          {formattedTotals.fat || '-'}
        </Box>
      </Stack>

      <Stack direction="row">
        <Box sx={{ color: 'text.secondary' }}>Вугливоди</Box>
        <Box sx={{ width: 160 }}>{formattedTotals.carbohydrates || '-'}</Box>
      </Stack>

      <Stack direction="row" sx={{ typography: 'subtitle1' }}>
        <div>Грами</div>
        <Box sx={{ width: 160 }}>{formattedTotals.weight || '-'}</Box>
      </Stack>
    </Stack>
  );

  return (
    <Card>
      <CardHeader
        title={title}
        subheader="Ця інформація потрібна гостям, щоб розуміти реальний склад страви, і він міг обрати те, що йому довподоби"
      />

      <Box sx={{ p: 3 }}>
        <Divider sx={{ mb: 3 }} />
        <Stack divider={<Divider flexItem sx={{ borderStyle: 'dashed' }} />} spacing={3}>
          {fields.map((item, index) => (
            <IngredientItem
              key={item.id}
              index={index}
              ingredients={ingredients}
              handleChangeQuantity={handleChangeQuantity}
              handleRemove={handleRemove}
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
            Додати інгрідієнт
          </Button>
        </Stack>

        {renderTotal}
      </Box>
    </Card>
  );
}
