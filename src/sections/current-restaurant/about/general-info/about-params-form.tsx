import type { ITags, IAboutGeneralInfo } from 'src/types/about-general-info';

import { useState, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import { Box, Chip, Grid, MenuItem, IconButton, InputAdornment } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useLanguageTabs } from 'src/hooks/use-language-tabs';

import { fetchRestaurantTags } from 'src/api/restaurant';
import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Field } from 'src/components/hook-form';
import { LanguagesTabs } from 'src/components/languages-tabs/languages-tabs.';

import { _typeRestaurant, PREORDER_ALLOW_DAYS } from './constant';

export function AboutParamsForm() {
  const [tags, setTags] = useState<ITags[]>([]);

  const {
    formState: { errors },
  } = useFormContext<IAboutGeneralInfo>();
  const { language, setLanguage } = useLanguageTabs(errors, 'address.translations');

  const fetchTags = async () => {
    try {
      const response = await fetchRestaurantTags();
      setTags(response);
    } catch (error) {
      console.error('Помилка', error);
      toast.error('Не вдалося завантажити теги');
    }
  };

  useEffect(() => {
    fetchTags();
  }, []);

  const password = useBoolean();

  const renderProperties = (
    <Card>
      <CardHeader
        title="Параметри"
        subheader="Додаткові параметри, які дозволять більше розповісти гостям про ваш заклад"
        sx={{ mb: 3 }}
      />

      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Switch
          name="is_reservation_available"
          labelPlacement="end"
          label="Увімкнути функціонал бронювання"
        />
        <Stack
          spacing={2}
          display="flex"
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'start', sm: 'center' }}
        >
          <Typography variant="subtitle2" sx={{ flexShrink: 0 }}>
            Попереднє замовлення:
          </Typography>
          <Field.Select fullWidth name="preorder_allow_days" label="Попереднє замовлення">
            {PREORDER_ALLOW_DAYS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Field.Select>
        </Stack>
        <Field.Switch
          name="workingInBlackout"
          labelPlacement="end"
          label="Заклад працює під час блекауту"
        />
        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Додаткові параметри</Typography>
          <Field.Autocomplete
            name="restaurant_tags"
            placeholder="Додаткові параметри"
            multiple
            freeSolo
            disableCloseOnSelect
            options={tags.map((option) => option)}
            getOptionLabel={(option) => option.translations.ua.name}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            groupBy={(option) => option.category.translations.ua.name}
            renderOption={(props, option) => (
              <li {...props} key={option.id}>
                {option.translations.ua.name}
              </li>
            )}
            renderTags={(selected, getTagProps) =>
              selected.map((option, index) => (
                <Chip
                  {...getTagProps({ index })}
                  key={option.id}
                  label={option.translations.ua.name}
                  size="small"
                  color="info"
                  variant="soft"
                />
              ))
            }
          />
          <Typography
            component="span"
            fontSize={12}
            color="text.secondary"
            sx={{ display: 'flex', gap: '2px' }}
          >
            <Iconify icon="mingcute:warning-fill" width={16} /> Вказуйте тільки реальні параметри,
            так як ваші гості будуть на це розраховувати
          </Typography>
        </Stack>

        <Field.Select fullWidth name="type" label="Оберіть тип закладу">
          {_typeRestaurant.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Field.Select>
        <LanguagesTabs name={language} setName={setLanguage} />

        {TRANSLATION_LANGUAGES.map(
          (tab) =>
            language.code === tab.code && (
              <Box key={tab.id} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Field.Text
                  name={`address.translations.${tab.code}.city`}
                  label={`Місто (${tab.language})`}
                />
                {TRANSLATION_LANGUAGES.map(
                  (otherTab) =>
                    otherTab.code !== tab.code &&
                    errors?.address?.translations?.[otherTab.code]?.city && (
                      <Typography color="error" variant="body2" key={otherTab.id}>
                        Поле для {otherTab.language} не заповнене.
                      </Typography>
                    )
                )}
                <Field.Text
                  name={`address.translations.${tab.code}.street`}
                  label={`Адреса (${tab.language})`}
                />
                {TRANSLATION_LANGUAGES.map(
                  (otherTab) =>
                    otherTab.code !== tab.code &&
                    errors?.address?.translations?.[otherTab.code]?.street && (
                      <Typography color="error" variant="body2" key={otherTab.id}>
                        Поле для {otherTab.language} не заповнене.
                      </Typography>
                    )
                )}
              </Box>
            )
        )}

        <Field.Text
          name="address.google_maps_link"
          label="Введіть посилання на Google Maps"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="bxs:navigation" />
              </InputAdornment>
            ),
          }}
        />
        <Typography variant="subtitle2">Координати</Typography>
        <Grid container item spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6}>
            <Field.Text
              name="address.longitude"
              label="Довгота"
              onInput={(e) => {
                const input = e.target as HTMLInputElement;
                input.value = input.value.replace(/[^0-9.]/g, '');
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Field.Text
              name="address.latitude"
              label="Широта"
              onInput={(e) => {
                const input = e.target as HTMLInputElement;
                input.value = input.value.replace(/[^0-9.]/g, '');
              }}
            />
          </Grid>
        </Grid>
      </Stack>
    </Card>
  );
  const renderWifi = (
    <Card>
      <CardHeader title="Параметри Wi-Fi мережі" sx={{ mb: 3 }} />

      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="wifi.name" label="Введіть назву Wi-Fi закладу" />

        <Field.Text
          name="wifi.password"
          label="Введіть пароль від вашого Wi-Fi"
          type={password.value ? 'text' : 'password'}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={password.onToggle} edge="end">
                  <Iconify icon={password.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Stack>
    </Card>
  );

  const renderPhones = (
    <Card>
      <CardHeader title="Телефони в закладі" sx={{ mb: 3 }} />

      <Divider />
      <Box sx={{ p: 3 }}>
        <Field.Phone name="phone" label="Телефон" country="UA" sx={{ width: 1 }} />
      </Box>
    </Card>
  );
  return (
    <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
      {renderProperties}
      {renderWifi}
      {renderPhones}
    </Stack>
  );
}
