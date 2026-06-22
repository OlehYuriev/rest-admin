import type { IAboutGeneralInfo } from 'src/types/about-general-info';

import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import { LoadingButton } from '@mui/lab';
import { Box, Tab, Tabs, Switch, FormControlLabel } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useTabs } from 'src/routes/hooks/use-tabs';

import { setStorage } from 'src/hooks/use-local-storage';
import { useRemoveFile } from 'src/hooks/use-remove-file';
import useTabErrorFocus from 'src/hooks/use-tab-error-focus';

import { handleError } from 'src/utils/errorHandler';

import { DashboardContent } from 'src/layouts/dashboard';
import { deleteImagesRestaurant, toggleRestaurantBlackout } from 'src/api/restaurant';

import { toast } from 'src/components/snackbar';
import { Form } from 'src/components/hook-form';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { useAuthContext } from 'src/auth/hooks';

import { AboutParamsForm } from '../general-info/about-params-form';
import { AboutSocialForm } from '../general-info/about-social-form';
import { AboutGeneralForm } from '../general-info/about-general-form';
import { AboutWorkingHoursForm } from '../general-info/about-working-hours-form';
import { GeneralInfoSchema, type GeneralInfoSchemaType } from '../general-info/utils.ts/scheme';
import {
  generalInfoValues,
  TABS_GENERAL_INFO,
  handleRestaurantSubmit,
} from '../general-info/utils.ts/utils';

type Props = {
  currentRestaurant?: IAboutGeneralInfo | null;
  fetchData: () => Promise<void>;
};

export function AboutGeneralInfo({ currentRestaurant, fetchData }: Props) {
  const { user } = useAuthContext();
  const tabs = useTabs('general');
  const [isChecked, setIsChecked] = useState(currentRestaurant?.is_published || false);
  const defaultValues = useMemo(() => generalInfoValues(currentRestaurant), [currentRestaurant]);

  useEffect(() => {
    setStorage('company', currentRestaurant?.translations.ua.name);
    setStorage('company-id', currentRestaurant?.id);
  }, [currentRestaurant]);

  useEffect(() => {
    setIsChecked(currentRestaurant?.is_published || false);
  }, [currentRestaurant?.is_published]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(event.target.checked);
  };
  const methods = useForm<GeneralInfoSchemaType>({
    mode: 'all',
    resolver: zodResolver(GeneralInfoSchema(isChecked)),
    defaultValues,
  });

  useEffect(() => {
    if (!isChecked) {
      methods.clearErrors();
    }
  }, [isChecked, methods]);
  const {
    reset,
    handleSubmit,
    setValue,
    getValues,
    formState: { isSubmitting, errors },
  } = methods;

  const images = getValues('images');

  const { handleRemoveFile, removedFiles, handleRemoveAllFiles } = useRemoveFile(
    images ?? [],
    setValue
  );

  useEffect(() => {
    if (currentRestaurant) {
      reset(defaultValues);
    }
  }, [currentRestaurant, defaultValues, reset]);

  const onSubmit = handleSubmit(async (data: GeneralInfoSchemaType) => {
    try {
      if (removedFiles) {
        await deleteImagesRestaurant(removedFiles);
      }
      await toggleRestaurantBlackout(data.workingInBlackout);
      await handleRestaurantSubmit(data, isChecked);
      await fetchData();
      toast.success('Збережено успішно');
    } catch (error) {
      console.error('Error saving restaurant:', error);
      handleError(error);
    }
  });
  const tabErrors = useMemo(
    () => ({
      general: ['logo', 'translations', 'images'],
      params: ['restaurant_tags', 'type', 'address', 'wifi', 'phone'],
      workingHours: ['work_schedule'],
    }),
    []
  );

  useTabErrorFocus<GeneralInfoSchemaType>({
    errors,
    tabErrors,
    setTabValue: tabs.setValue,
  });

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Загальні налаштування закладу"
        links={[
          { name: 'Головна', href: paths.dashboard.root },
          { name: 'Загальні налаштування закладу' },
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
                <Box>Будь ласка, заповніть всі поля</Box>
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
      />
      <Tabs value={tabs.value} onChange={tabs.onChange} sx={{ mb: { xs: 3, md: 5 } }}>
        {TABS_GENERAL_INFO.map((tab) => (
          <Tab key={tab.value} label={tab.label} icon={tab.icon} value={tab.value} />
        ))}
      </Tabs>
      <Form methods={methods} onSubmit={onSubmit}>
        {tabs.value === 'general' && (
          <AboutGeneralForm
            handleRemoveFile={handleRemoveFile}
            handleRemoveAllFiles={handleRemoveAllFiles}
          />
        )}
        {tabs.value === 'params' && <AboutParamsForm />}
        {tabs.value === 'workingHours' && <AboutWorkingHoursForm />}
        {tabs.value === 'social' && <AboutSocialForm logo={currentRestaurant?.logo.s} />}
      </Form>
    </DashboardContent>
  );
}
