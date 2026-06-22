import type { IMenuCategoryItem } from 'src/types/menu-category';
import type { TPosterDish, IMenuPositionItem } from 'src/types/menu-position';

import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import { LoadingButton } from '@mui/lab';
import { Box, Tab, Tabs, Switch, FormControlLabel } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { useTabs } from 'src/routes/hooks/use-tabs';

import useTabErrorFocus from 'src/hooks/use-tab-error-focus';
import { useScrollLocation } from 'src/hooks/use-scroll-location';

import { handleError } from 'src/utils/errorHandler';

import { updatePositionItem } from 'src/api/positions';
import { DashboardContent } from 'src/layouts/dashboard';

import { toast } from 'src/components/snackbar';
import { Form } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { useAuthContext } from 'src/auth/hooks';

import { NewIngredientSchema } from '../position/utils/scheme';
import { MenuPositionNewEditForm } from '../position/menu-position-new-edit-form';
import {
  createPayload,
  ingredientValues,
  formDataPosition,
  getIngredientsData,
} from '../position/utils/utils';

import type { NewIngredientSchemaType } from '../position/utils/scheme';

// ----------------------------------------------------------------------

const TABS = [
  {
    value: 'info',
    label: 'Загальна інформація',
    icon: <Iconify icon="solar:file-text-bold" width={24} />,
  },
  /*   {
    value: 'card',
    label: 'Тех. карта',
    icon: <Iconify icon="solar:notes-bold" width={24} />,
  },
  {
    value: 'create-ingredient',
    label: 'Додати свій інгредієнт',
    icon: <Iconify icon="material-symbols-light:food-bank-outline" width={24} />,
  }, */
];

// ----------------------------------------------------------------------

type Props = {
  currentData?: IMenuPositionItem | null;
  categories: IMenuCategoryItem[] | null;
};
export type TPosterDishWithStringPrice = Omit<TPosterDish, 'price'> & {
  price: string;
};
export function MenuPositionNewEditView({ currentData, categories }: Props) {
  const tabs = useTabs('info');
  const [isChecked, setIsChecked] = useState(currentData?.hidden === 0 ? true : false || false);
  const [didMount, setDidMount] = useState(false);
  const { user } = useAuthContext();
  const router = useRouter();

  const { saveScrollPosition, getBackHref } = useScrollLocation();

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const newChecked = event.target.checked;
    setIsChecked(newChecked);
  };

  useEffect(() => {
    setDidMount(true);
  }, []);

  useEffect(() => {
    if (!didMount) return;
    onSubmit().catch((err) => console.error('Помилка при автосейві:', err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isChecked]);

  const defaultValues = useMemo(() => ingredientValues(currentData), [currentData]);
  const methods = useForm<NewIngredientSchemaType>({
    mode: 'all',
    resolver: zodResolver(NewIngredientSchema(isChecked)),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  const onSubmit = handleSubmit(async (data: NewIngredientSchemaType) => {
    try {
      const ingredientsData = getIngredientsData(data.ingredients, data.createIngredient);

      const payload = createPayload(data, ingredientsData, isChecked ? 0 : 1);

      const formData = formDataPosition(payload);

      await updatePositionItem(currentData?.id || '', formData);
      saveScrollPosition();
      router.push(getBackHref(paths.dashboard.menu.position));
      toast.success(currentData ? 'Збережено успішно!' : 'Створено успішно!');
    } catch (error) {
      console.error(error);
      handleError(error);
    }
  });

  const tabErrors = useMemo(
    () => ({
      info: ['dish_image', 'translations', 'cooking_time', 'weight'],
      'create-ingredient': ['createIngredient'],
    }),
    []
  );

  useTabErrorFocus<NewIngredientSchemaType>({
    errors,
    tabErrors,
    setTabValue: tabs.setValue,
  });

  return (
    <DashboardContent sx={{ pt: 0 }}>
      <CustomBreadcrumbs
        heading={currentData ? 'Редагування позицій' : 'Створення нової позиції'}
        links={[
          { name: 'Головна', href: paths.dashboard.root },
          {
            name: 'Список позицій',
            onClick: () => saveScrollPosition(),
            href: getBackHref(paths.dashboard.menu.position),
          },
          { name: currentData ? 'Редагування позицій' : 'Створення нової позиції' },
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
            <FormControlLabel
              control={
                <Switch
                  checked={isChecked}
                  onChange={handleChange}
                  inputProps={{ id: 'publish-switch' }}
                />
              }
              label="Опублікувати"
            />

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
        sx={{
          position: 'sticky',
          top: {
            xs: 'var(--layout-header-mobile-height)',
            md: 'var(--layout-header-desktop-height)',
          },
          zIndex: 9,
          backdropFilter: 'blur(6px)',
        }}
      />

      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Tabs value={tabs.value} onChange={tabs.onChange} sx={{ mb: { xs: 3, md: 5 } }}>
          {TABS.map((tab) => (
            <Tab key={tab.value} label={tab.label} icon={tab.icon} value={tab.value} />
          ))}
        </Tabs>
      </Box>
      <Form methods={methods}>
        {tabs.value === 'info' && (
          <MenuPositionNewEditForm categories={categories} currentData={currentData} />
        )}
        {/*    {tabs.value === 'card' && <IngredientList title="Список інгрідієнтів цієї страви" />}
        {tabs.value === 'create-ingredient' && <MenuPositionCreateIngredient />} */}
      </Form>
    </DashboardContent>
  );
}
