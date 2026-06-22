import type { ITable } from 'src/types/zone';

import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import { Stack, Divider, MenuItem, Typography } from '@mui/material';

import { useRemoveFile } from 'src/hooks/use-remove-file';
import { useLanguageTabs } from 'src/hooks/use-language-tabs';

import { handleError } from 'src/utils/errorHandler';
import { limitToNumericInput } from 'src/utils/format-number';

import { MAX_FILE_SIZE } from 'src/constants';
import { saveImagesTable, deleteImagesTable } from 'src/api/table-zone';
import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { UploadHelperText } from 'src/components/upload';
import { LanguagesTabs } from 'src/components/languages-tabs/languages-tabs.';

import { tableValues } from './utils/utils';
import { saveTable } from './utils/savet-table';
import { TableQuickEditSchema } from './utils/schema';

import type { TableQuickEditSchemaType } from './utils/schema';

// ----------------------------------------------------------------------

const _formTable = [
  { value: 'square', label: 'Квадрат' },
  { value: 'circle', label: 'Круг' },
];

// ----------------------------------------------------------------------

type Props = {
  open: boolean;
  onClose: () => void;
  onUpdate: (id: string, updates: Partial<ITable> | null) => void;
  table: ITable;
};

export function TableQuickNewEditForm({ open, onClose, table, onUpdate }: Props) {
  const [loadButton, setLoadButton] = useState(false);

  const defaultValues = useMemo(
    () => tableValues(table as unknown as TableQuickEditSchemaType),
    [table]
  );

  const methods = useForm<TableQuickEditSchemaType>({
    mode: 'all',
    resolver: zodResolver(TableQuickEditSchema),
    defaultValues,
  });

  const {
    reset,
    setValue,
    getValues,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;
  const images = getValues('images');

  const { language, setLanguage } = useLanguageTabs(errors);

  // ----------------------------------------------------------------------

  useEffect(() => {
    if (table) {
      reset(defaultValues);
    }
  }, [defaultValues, reset, table]);

  // ----------------------------------------------------------------------

  const { handleRemoveFile, removedFiles, handleRemoveAllFiles } =
    useRemoveFile<TableQuickEditSchemaType>(images, setValue);

  const onSubmit = handleSubmit(async (data) => {
    setLoadButton(true);
    if (table) {
      try {
        await saveTable(table, data);

        if (removedFiles) {
          await deleteImagesTable(table.id, removedFiles);
        }

        const files = data.images.filter((image) => image instanceof File);
        if (files.length > 0) {
          await saveImagesTable(table.id, files);
        }
        const obj = {
          ...data,
          max_seats: data?.max_seats ? Number(data.max_seats) : 0,
          hidden: data?.hidden ? 1 : (0 as 0 | 1),
        };

        onUpdate(table.id, obj);

        onClose();

        toast.success(`Налаштування стола "${data?.translations?.ua?.name}" успішно збережено!`);
      } catch (error) {
        handleError(error);
        console.log(error);
      } finally {
        setLoadButton(false);
      }
    }
  });

  return (
    <Dialog
      fullWidth
      maxWidth={false}
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { maxWidth: 720 } }}
    >
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle>Редагування столу</DialogTitle>

        <DialogContent>
          <Stack sx={{ m: 3, mr: 2 }}>
            <Typography component="h1" color="text.primary" fontSize={16} fontWeight={600}>
              Інформація про стіл
            </Typography>
            <Typography component="span" fontSize={14} color="text.secondary">
              Тут ви можете налаштувати інформацію про стіл
            </Typography>

            <Divider />

            <Box sx={{ display: 'flex', flexDirection: 'column', rowGap: 3, mt: 3 }}>
              <LanguagesTabs name={language} setName={setLanguage} />
              {TRANSLATION_LANGUAGES.map(
                (tab) =>
                  language.code === tab.code && (
                    <Box key={tab.id} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                      <Field.Text
                        name={`translations.${tab.code}.name`}
                        label={`Назва стола (${tab.language})`}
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
              <Field.Switch name="hidden" labelPlacement="end" label="Приховати стіл" />
              <Stack spacing={1.5}>
                <Typography variant="subtitle2">Зображення столу 1-4 фото</Typography>

                <Field.Upload
                  multiple
                  thumbnail
                  name="images"
                  accept={{ 'image/png': [], 'image/jpeg': [], 'image/jpg': [] }}
                  maxSize={MAX_FILE_SIZE}
                  onRemove={handleRemoveFile}
                  onRemoveAll={handleRemoveAllFiles}
                  value={images.map((file) => ('image' in file ? file?.image.l : file))}
                  disabled={images.length >= 4}
                  helperText={
                    <UploadHelperText formats="*.jpeg, *.jpg, *.png" ratio="вертикальні 16:9" />
                  }
                />
              </Stack>
              <Field.Text
                name="min_seats"
                label="На скільки людей розрахований стіл"
                type="number"
                onInput={(e) => limitToNumericInput(e, 3)}
              />
              <Field.Text
                name="max_seats"
                label="Скільки додатково людей може сісти"
                onInput={(e) => limitToNumericInput(e, 3)}
              />
              <Field.Select name="shape" label="Форма столу">
                {_formTable.map((status) => (
                  <MenuItem key={status.value} value={status.value}>
                    {status.label}
                  </MenuItem>
                ))}
              </Field.Select>
            </Box>
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button variant="outlined" onClick={onClose}>
            Назад
          </Button>

          <LoadingButton type="submit" loading={isSubmitting || loadButton} variant="contained">
            {table ? 'Зберегти зміни' : 'Створити стіл'}
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
