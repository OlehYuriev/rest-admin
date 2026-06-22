import type { IMenuCategoryItem } from 'src/types/menu-category';

import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';

import { LoadingButton } from '@mui/lab';
import { Box, Card, Stack, Switch, Divider, CardHeader, FormControlLabel } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useScrollLocation } from 'src/hooks/use-scroll-location';

import { handleError } from 'src/utils/errorHandler';

import { DashboardContent } from 'src/layouts/dashboard';
import { createCategory, updateCategory, priorityCategory } from 'src/api/category';

import { toast } from 'src/components/snackbar';
import { Form } from 'src/components/hook-form';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { useAuthContext } from 'src/auth/hooks';

import { CategorySchema } from '../category/utils/scheme';
import { categoryValues, isAllowedCategory } from '../category/utils/utils';
import { MenuCategoryNewEditForm } from '../category/menu-category-new-edit-form';
import { CategoryTimeSettingsList } from '../category/category-time-settings-list';

import type { CategorySchemaType } from '../category/utils/scheme';

// ----------------------------------------------------------------------
type Props = {
  currentData?: IMenuCategoryItem | null;
  categories: IMenuCategoryItem[] | null;
  allCategories: IMenuCategoryItem[] | null;
};
export function MenuCategoryNewEditView({ currentData, categories, allCategories }: Props) {
  const [isChecked, setIsChecked] = useState(currentData?.status === 'open' || false);
  const router = useRouter();
  const { user } = useAuthContext();
  const notCategory = currentData && !isAllowedCategory(currentData);
  const queryClient = useQueryClient();
  const { saveScrollPosition, getBackHref } = useScrollLocation();

  useEffect(() => {
    setIsChecked(currentData?.status === 'open');
  }, [currentData?.status]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(event.target.checked);
  };

  const defaultValues = useMemo(() => categoryValues(currentData), [currentData]);

  const methods = useForm<CategorySchemaType>({
    mode: 'all',
    resolver: zodResolver(CategorySchema(categories)),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (currentData) {
      reset(defaultValues);
    }
  }, [currentData, defaultValues, reset]);

  const onSubmit = handleSubmit(async (data) => {
    try {
      const categoryInfo = {
        status: isChecked ? 'open' : 'hidden',
        translations: {
          ...data.translations,
          en: {
            name: !data?.translations?.en?.name
              ? data?.translations?.ua?.name
              : data?.translations?.en?.name,
          },
        },
      };

      const updatedPriorities =
        allCategories?.map((category) => ({
          id: category.id,
          priority: category.id === currentData?.id ? +data.priority : category.priority,
        })) ?? [];
      if (updatedPriorities.length > 0) {
        await priorityCategory({ data: updatedPriorities });
      }
      if (currentData?.id) {
        await updateCategory(currentData?.id, categoryInfo);
      } else {
        await createCategory(categoryInfo);
      }

      toast.success(
        currentData
          ? `Категорія ${data.translations.ua.name} успішно відредагована!`
          : `Категорія ${data.translations.ua.name} успішно створена!`
      );
      queryClient.invalidateQueries({
        queryKey: ['categories'],
        exact: false, // обновит все под-ключи, например ['categories', {search:'pizza'}]
      });
      router.push(paths.dashboard.menu.root);
    } catch (error) {
      console.error(error);
      handleError(error);
    }
  });

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading={currentData ? 'Редагування категорії' : 'Створення нової категорії'}
        links={[
          { name: 'Головна', href: paths.dashboard.root },
          {
            name: 'Список категорій',
            href: getBackHref(paths.dashboard.menu.root),
            onClick: () => saveScrollPosition(),
          },
          { name: currentData ? 'Редагування категорії' : 'Створення нової категорії' },
        ]}
        action={
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            <FormControlLabel
              control={
                <Switch
                  disabled={Boolean(notCategory)}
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
      />
      <Card sx={{ mx: 'auto', width: 1, maxWidth: { xs: 720, xl: 880 } }}>
        <CardHeader
          title="Загальна інформація"
          subheader="Інформація для відображення в додатку, ці пункти обовʼязкові до заповнення"
          sx={{ mb: 3 }}
        />
        <Divider />
        <Stack spacing={3} sx={{ p: 3 }}>
          <Form methods={methods} onSubmit={onSubmit}>
            <MenuCategoryNewEditForm currentData={currentData} notCategory={Boolean(notCategory)} />
          </Form>
          {currentData?.id && <CategoryTimeSettingsList categoryId={currentData?.id || ''} />}
        </Stack>
      </Card>
    </DashboardContent>
  );
}
