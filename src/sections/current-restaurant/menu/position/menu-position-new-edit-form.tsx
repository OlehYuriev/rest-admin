import type { IMenuPositionItem } from 'src/types/menu-position';
import type { IMenuCategoryItem } from 'src/types/menu-category';

import { useCallback } from 'react';
import { useFormContext } from 'react-hook-form';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import { Box, MenuItem, TextField } from '@mui/material';

import { useLanguageTabs } from 'src/hooks/use-language-tabs';

import { limitToNumericInput } from 'src/utils/format-number';

import { MAX_FILE_SIZE } from 'src/constants';
import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import { Field } from 'src/components/hook-form';
import { Upload, UploadHelperText } from 'src/components/upload';
import { LanguagesTabs } from 'src/components/languages-tabs/languages-tabs.';

import { mapPosterDish } from './utils/utils';
import { TYPE_DISH, BUSSNESS_TYPEH } from './constants';
import { MenuPositionWeights } from './menu-position-weights';
import { MenuPositionModifierList } from './menu-position-modifier-list';

import type { TPosterDishWithStringPrice } from '../view';

// ----------------------------------------------------------------------

type Props = {
  categories?: IMenuCategoryItem[] | null;
  currentData: IMenuPositionItem | null | undefined;
};

export function MenuPositionNewEditForm({ categories, currentData }: Props) {
  const {
    setValue,
    formState: { errors },
  } = useFormContext<IMenuPositionItem>();
  const posterDish: TPosterDishWithStringPrice = mapPosterDish(currentData);
  const { language, setLanguage } = useLanguageTabs(errors);

  const handleRemoveFile = useCallback(() => {
    setValue('dish_image', null);
  }, [setValue]);
  const flexWidth = { xs: '100%', sm: '50%' };
  const renderDetails = (
    <Card sx={{ pb: 3.5 }}>
      <CardHeader
        title="Загальна інформація"
        subheader="Інформація для відображення в додатку, ці пункти обовʼязкові до заповнення"
        sx={{ mb: 3 }}
      />

      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <LanguagesTabs name={language} setName={setLanguage} />
        <Stack spacing={3} display="flex" flexDirection={{ xs: 'column', sm: 'row' }}>
          <Stack spacing={3} flex={1}>
            {TRANSLATION_LANGUAGES.map(
              (tab) =>
                language.code === tab.code && (
                  <Box key={tab.id} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <Field.Text
                      name={`translations.${tab.code}.name`}
                      label={`Назва позиції  (${tab.language})`}
                    />

                    {TRANSLATION_LANGUAGES.map(
                      (otherTab) =>
                        otherTab.code !== tab.code &&
                        errors.translations?.[otherTab.code]?.name && (
                          <Typography color="error" variant="body2" key={otherTab.id}>
                            Поле для {otherTab.language} не заповнене.
                          </Typography>
                        )
                    )}
                    <Field.Text
                      name={`translations.${tab.code}.description`}
                      label={`Опис позиції  (${tab.language})`}
                      multiline
                      maxRows={15}
                      minRows={3}
                    />

                    {TRANSLATION_LANGUAGES.map(
                      (otherTab) =>
                        otherTab.code !== tab.code &&
                        errors.translations?.[otherTab.code]?.description && (
                          <Typography color="error" variant="body2" key={otherTab.id}>
                            Поле для {otherTab.language} не заповнене.
                          </Typography>
                        )
                    )}
                  </Box>
                )
            )}
          </Stack>
          <Stack spacing={3} flex={1}>
            <TextField value={posterDish.name} label="Назва позиції в постері" disabled />
            <TextField
              value={posterDish?.description}
              label="Опис позиції в постері"
              multiline
              maxRows={15}
              minRows={3}
              disabled
            />
          </Stack>
        </Stack>
        <Stack spacing={3} display="flex" flexDirection={{ xs: 'column', sm: 'row' }}>
          <Field.Select name="category" label="Оберіть категорію" sx={{ flex: flexWidth }}>
            {categories?.map((category) => (
              <MenuItem key={category.id} value={category.id}>
                {category?.translations?.ua?.name}
              </MenuItem>
            ))}
          </Field.Select>
          <TextField
            value={posterDish?.category_name}
            label="Назва категоріі в постері"
            disabled
            sx={{ flex: flexWidth }}
          />
        </Stack>
        <Field.Select name="dish_type" label="Тип страви">
          {TYPE_DISH?.map((dish) => (
            <MenuItem key={dish.value} value={dish.value}>
              {dish.name}
            </MenuItem>
          ))}
        </Field.Select>
        <Field.Select name="merchantType" label="Оберіть ФОП або ТОВ">
          {BUSSNESS_TYPEH?.map((dish) => (
            <MenuItem key={dish.value} value={dish.value}>
              {dish.name}
            </MenuItem>
          ))}
        </Field.Select>
        <Field.Checkbox name="is_main" label="Головна страва" />
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ width: 1 }}>
          <Stack spacing={1.5} flex="50%">
            <Typography variant="subtitle2">Зображення страви</Typography>

            <Field.Upload
              name="dish_image"
              maxSize={MAX_FILE_SIZE}
              onDelete={handleRemoveFile}
              helperText={
                <UploadHelperText formats="*.jpeg, *.jpg, *.png, *.webp" ratio="квадрат 1:1" />
              }
            />
          </Stack>
          <Stack spacing={1.5} flex="50%">
            <Typography variant="subtitle2">Зображення в постері</Typography>
            <Upload value={posterDish.photo} disabled />
          </Stack>
        </Stack>
        <Stack spacing={3} display="flex" flexDirection={{ xs: 'column', sm: 'row' }}>
          <Field.Text name="price" label="Ціна(грн)" disabled sx={{ flex: flexWidth }} />

          <TextField
            value={posterDish.price}
            label="Ціна в постері"
            disabled
            sx={{ flex: flexWidth }}
          />
        </Stack>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ width: 1 }}>
          <Field.Text
            size="small"
            name="kcal"
            label="К"
            placeholder="0.00"
            onInput={(e) => limitToNumericInput(e, 4, true)}
          />
          <Field.Text
            size="small"
            name="nutritional_values.protein"
            label="Б"
            placeholder="0.00"
            onInput={(e) => limitToNumericInput(e, 3, true)}
            inputProps={{ max: 99, min: 0, step: 1 }}
          />
          <Field.Text
            size="small"
            name="nutritional_values.fat"
            label="Ж"
            placeholder="0.00"
            onInput={(e) => limitToNumericInput(e, 3, true)}
          />
          <Field.Text
            size="small"
            name="nutritional_values.carbohydrates"
            label="В"
            placeholder="0.00"
            onInput={(e) => limitToNumericInput(e, 3, true)}
          />
        </Stack>
        <Field.Text name="cooking_time" label="Час приготування в хвилинах" type="number" />

        <Stack spacing={3} display="flex" flexDirection={{ xs: 'column', sm: 'row' }}>
          <Field.Text
            name="weight"
            label="Вага виходу позиції (г)"
            onInput={(e) => limitToNumericInput(e, 8, true)}
            sx={{ flex: flexWidth }}
          />

          <TextField
            value={posterDish.weight_flag}
            label="Вага в постер"
            disabled
            sx={{ flex: flexWidth }}
          />
        </Stack>
        <MenuPositionWeights />
        <MenuPositionModifierList currentData={currentData} />
      </Stack>
    </Card>
  );

  return (
    <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
      {renderDetails}
    </Stack>
  );
}
