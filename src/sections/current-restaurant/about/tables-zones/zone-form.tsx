import type { IZone } from 'src/types/zone';
import type { Dispatch, SetStateAction } from 'react';

import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import { LoadingButton } from '@mui/lab';
import { Stack, Typography } from '@mui/material';

import { useLanguageTabs } from 'src/hooks/use-language-tabs';

import { $api } from 'src/utils/axios';
import { handleError } from 'src/utils/errorHandler';
import { limitToNumericInput } from 'src/utils/format-number';

import { updateZone, updateTable } from 'src/api/table-zone';
import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';
import { LanguagesTabs } from 'src/components/languages-tabs/languages-tabs.';

import { ZoneQuickEditSchema } from './utils/schema';
import { zoneValues, formatTableData } from './utils/utils';

import type { ZoneQuickEditSchemaType } from './utils/schema';

type Props = {
  zone: IZone;
  editZone?: (zoneId: string, updatedZone: Partial<IZone>) => void;
  fetchData: () => Promise<IZone[]>;
  setZones: Dispatch<SetStateAction<IZone[]>>;
  downloadFile: File | null;
  deleteFile: boolean;
};

export function ZoneForm({ zone, editZone, fetchData, setZones, downloadFile, deleteFile }: Props) {
  const defaultValues = useMemo(
    () => zoneValues(zone as unknown as ZoneQuickEditSchemaType),
    [zone]
  );

  const methods = useForm<ZoneQuickEditSchemaType>({
    mode: 'all',
    resolver: zodResolver(ZoneQuickEditSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    setValue,
    formState: { isSubmitting, errors },
  } = methods;

  const { language, setLanguage } = useLanguageTabs(errors);

  // ----------------------------------------------------------------------

  const onSubmit = handleSubmit(async (data: ZoneQuickEditSchemaType) => {
    try {
      const requestData = {
        zones: [
          {
            id: zone.id,
            ...data,
            sort_order: +data.sort_order,
            translations: {
              ...data.translations,
              en: {
                name: data?.translations?.en?.name?.trim()
                  ? data.translations.en.name
                  : data.translations.ua.name,
              },
            },
          },
        ],
      };

      if (downloadFile) {
        const formData = new FormData();
        formData.append('images', downloadFile);
        await $api.put(`/admin/restaurant-table-admin/${zone.id}/image`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
      }
      if (deleteFile) {
        await $api.delete(`/admin/restaurant-table-admin/${zone.id}/image`);
      }
      await updateZone(zone.id, requestData);
      if (editZone) {
        editZone(zone.id, data);

        const zoneTablesData = zone.tables.map((table) => formatTableData(table));
        const requestTables = { tables: zoneTablesData };
        await updateTable(requestTables);
      }
      if (!data?.translations?.en?.name) {
        setValue('translations.en.name', data?.translations?.ua?.name);
      }
      const res = await fetchData();
      setZones(res);
      toast.success('Збережено успішно');
    } catch (error) {
      console.error(error);
      handleError(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <LanguagesTabs name={language} setName={setLanguage} />

      {TRANSLATION_LANGUAGES.map(
        (tab) =>
          language.code === tab.code && (
            <Box key={tab.id} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Field.Text
                name={`translations.${tab.code}.name`}
                label={`Назва зони (${tab.language})`}
              />

              {TRANSLATION_LANGUAGES.map(
                (otherTab) =>
                  otherTab.code !== tab.code &&
                  methods.formState.errors.translations?.[otherTab.code]?.name && (
                    <Typography color="error" variant="body2" key={otherTab.id}>
                      Поле для {otherTab.language} не заповнене.
                    </Typography>
                  )
              )}
            </Box>
          )
      )}

      <Typography sx={{ mt: 3 }}>Параметри залу:</Typography>
      <Field.Switch name="is_hidden" labelPlacement="end" label="Приховати зал" />
      <Box
        rowGap={3}
        columnGap={2}
        display="grid"
        gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}
        sx={{ mt: 3 }}
      >
        <Field.Text
          name="width"
          type="number"
          label="Ширина залу, в метрах"
          onInput={(e) => limitToNumericInput(e, 8)}
        />
        <Field.Text
          name="length"
          type="number"
          label="Довжина залу, в метрах"
          onInput={(e) => limitToNumericInput(e, 8)}
        />
      </Box>
      <Stack sx={{ mt: 3 }}>
        <Field.Text
          name="sort_order"
          label="Порядок сортування"
          onInput={(e) => limitToNumericInput(e, 2)}
          inputProps={{ max: 99, min: 0, step: 1 }}
        />
        <Typography
          component="span"
          fontSize={12}
          color="text.secondary"
          sx={{ display: 'flex', gap: '2px', mt: 1 }}
        >
          <Iconify icon="mingcute:warning-fill" width={16} /> Це потрібно для порядку відображення в
          додатку. 0 - перший, 99 - останній.
        </Typography>
      </Stack>
      <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
        <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
          Зберегти
        </LoadingButton>
      </Box>
    </Form>
  );
}
