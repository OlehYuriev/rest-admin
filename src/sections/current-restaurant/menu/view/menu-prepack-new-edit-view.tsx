import type { TPrepackItem } from 'src/types/prepack';

import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { LoadingButton } from '@mui/lab';
import { Box, Button, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';
import { useLanguageTabs } from 'src/hooks/use-language-tabs';
import { useScrollLocation } from 'src/hooks/use-scroll-location';

import { $api } from 'src/utils/axios';
import { endpoints } from 'src/utils/endpoints';
import { handleError } from 'src/utils/errorHandler';

import { DashboardContent } from 'src/layouts/dashboard';
import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { LanguagesTabs } from 'src/components/languages-tabs';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { useAuthContext } from 'src/auth/hooks';

import { IngredientList } from '../ingredient-list';
import { PrepackValues } from '../prepack/utils/utils';
import { CreateIngredientForm } from '../create-ingredient-form';
import { NewPrepackSchema, type NewPrepackSchemaType } from '../prepack/utils/scheme';

// ----------------------------------------------------------------------

type Props = {
  currentData?: TPrepackItem | null;
};

export function MenuPrepackNewEditView({ currentData }: Props) {
  const { user } = useAuthContext();
  const router = useRouter();
  const quickEdit = useBoolean();
  const defaultValues = useMemo(() => PrepackValues(currentData), [currentData]);
  const methods = useForm<NewPrepackSchemaType>({
    mode: 'all',
    resolver: zodResolver(NewPrepackSchema),
    defaultValues,
  });

  const { saveScrollPosition, getBackHref } = useScrollLocation();

  const {
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;
  const { language, setLanguage } = useLanguageTabs(errors);

  const onSubmit = handleSubmit(async (data) => {
    const totalWeight = data.ingredients.reduce((acc, item) => acc + item.weight, 0);
    const prepackPayload = {
      weight: totalWeight,
      translations: data.translations,
      ingredients: data.ingredients.map((item) => ({
        weight: item.weight,
        kcal: item.ingredient.kcal,
        nutritional_values: item.ingredient.nutritional_values,
        translations: item.ingredient.translations,
      })),
    };
    try {
      if (currentData?.id) {
        await $api.put(endpoints.admin.prepack.item(currentData?.id), prepackPayload);
      } else {
        /*       const ingredientsData = getIngredientsData(data.ingredients, data.createIngredient); */
        /*     console.log(data); */
        await $api.post('/admin/restaurant-prepacks-admin', prepackPayload);
      }
      router.push(paths.dashboard.menu.prepackList);
      toast.success(currentData ? 'Збережено успішно!' : 'Створено успішно!');
    } catch (error) {
      console.error(error);
      handleError(error);
    }
  });

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading={currentData ? 'Редагування напівфабриката' : 'Створення нового напівфабриката'}
        links={[
          { name: 'Головна', href: paths.dashboard.root },
          {
            name: 'Список напівфабрикатів',
            href: getBackHref(paths.dashboard.menu.prepackList),
            onClick: () => saveScrollPosition(),
          },
          { name: currentData ? 'Редагування напівфабриката' : 'Створення нового напівфабриката' },
        ]}
        action={
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            {Object.keys(errors).length > 0 && (
              <Box
                sx={{
                  color: 'red',
                  position: 'absolute',
                  right: 0,
                  top: 40,
                  left: { xs: 0, md: 'auto' },
                }}
              >
                <Box>Будь ласка, заповніть всі поля:</Box>
              </Box>
            )}
            <Button variant="contained" sx={{ ml: 2 }} onClick={quickEdit.onTrue}>
              Створити інгредієнт
            </Button>
            <LoadingButton
              type="submit"
              variant="contained"
              loading={isSubmitting}
              sx={{ ml: 2 }}
              onClick={onSubmit}
              disabled={!user?.synced_with_poster}
            >
              Зберегти
            </LoadingButton>
          </Box>
        }
      />
      <CreateIngredientForm open={quickEdit.value} onClose={quickEdit.onFalse} />
      <Form methods={methods}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center' }}>
          <LanguagesTabs name={language} setName={setLanguage} />
        </Box>
        {TRANSLATION_LANGUAGES.map(
          (tab) =>
            language.code === tab.code && (
              <Box key={tab.id} sx={{ display: 'flex', flexDirection: 'column', gap: 3, mb: 3 }}>
                <Field.Text
                  name={`translations.${tab.code}.name`}
                  label={`Назва категорії  (${tab.language})`}
                />

                {TRANSLATION_LANGUAGES.map(
                  (otherTab) =>
                    otherTab.code !== tab.code &&
                    errors.translations?.[otherTab.code]?.name && (
                      <Typography color="error" variant="body2" key={otherTab.id}>
                        Помилка в пол {otherTab.language}
                      </Typography>
                    )
                )}
              </Box>
            )
        )}

        <IngredientList title="Список інгредієнтів цього напівфабрикату" />
        {/*         {tabs.value === 'create-ingredient' && <MenuPositionCreateIngredient />} */}
      </Form>
    </DashboardContent>
  );
}
