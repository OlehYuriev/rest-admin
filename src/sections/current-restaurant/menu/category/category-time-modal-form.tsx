import type { TSchedule, TDayOfWeek } from 'src/types/schedule';

import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import { Stack, Typography, InputAdornment } from '@mui/material';

import { handleError } from 'src/utils/errorHandler';
import { formatTimeOnInput, validateTimeOnBlur } from 'src/utils/format-time';

import { createSchedule, updateSchedule } from 'src/api/schedule';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';

import { CategoryTimeSettingsSchema } from './utils/scheme';
import { weekDays, DAY_OF_WEEK_SHORT_UA } from './constants';
import { getCategoryTimeSettingValues } from './utils/utils';

import type { CategoryTimeSettingsSchemaType } from './utils/scheme';

type Props = {
  open: boolean;
  onClose: () => void;
  currentUser?: TSchedule;
  categoryId: string;
  fetchData: () => Promise<void>;
  totalItems: number;
};

export function CategoryTimeModalForm({
  currentUser,
  open,
  onClose,
  categoryId,
  fetchData,
  totalItems,
}: Props) {
  const defaultValues = useMemo(() => getCategoryTimeSettingValues(currentUser), [currentUser]);

  const methods = useForm<CategoryTimeSettingsSchemaType>({
    mode: 'all',
    resolver: zodResolver(CategoryTimeSettingsSchema()),
    defaultValues,
  });

  const {
    handleSubmit,
    setValue,
    reset,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    const name = data.name.trim() || `Розклад №${totalItems + 1}`;
    const dataDay = Object.entries(data.daysOfWeek)
      .filter(([_, isChecked]) => isChecked)
      .map(([day]) => day as TDayOfWeek);

    const formattedData = {
      name,
      scheduleType: data.scheduleType,
      daysOfWeek: dataDay,
      startTime: data.work_schedule.startTime,
      endTime: data.work_schedule.endTime,
    };

    try {
      if (currentUser) {
        await updateSchedule(currentUser.id, formattedData);
      } else {
        await createSchedule(categoryId, formattedData);
        reset();
      }

      await fetchData();
      toast.success(currentUser ? 'Оновлено успішно' : 'Створено успішно');

      onClose();
    } catch (e) {
      console.error(e);
      handleError(e);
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
        <DialogTitle>{currentUser ? 'Редагування розкладу' : 'Створення розкладу'}</DialogTitle>

        <DialogContent>
          <Stack gap={1} mt={1}>
            <Field.Text name="name" label="Назва розкладу(опціонально)" />
            <Stack spacing={1} display="flex" direction="column">
              <Typography variant="subtitle2" sx={{ flexShrink: 0 }}>
                Попереднє замовлення:
              </Typography>
              <Field.RadioGroup
                name="scheduleType"
                options={[
                  { label: 'Показувати в цей час', value: 'show_only' },
                  { label: 'Приховувати в цей час', value: 'hide_during' },
                ]}
              />
            </Stack>
            <Typography variant="subtitle2" sx={{ flexShrink: 0 }}>
              Дні тижня:
            </Typography>
            <Box
              display="grid"
              gridTemplateRows="repeat(3, auto)"
              gridAutoFlow="column"
              maxWidth={300}
            >
              {weekDays.map((day) => (
                <Field.Checkbox
                  key={day}
                  name={`daysOfWeek.${day}`}
                  label={DAY_OF_WEEK_SHORT_UA[day]}
                />
              ))}
            </Box>
            <Typography variant="subtitle2" sx={{ flexShrink: 0 }}>
              Час інтервалу:
            </Typography>
            <Field.Text
              name="work_schedule.startTime"
              label="Початок"
              inputProps={{ maxLength: 5 }}
              onInput={formatTimeOnInput}
              onBlur={(e) => validateTimeOnBlur<CategoryTimeSettingsSchemaType>(e, setValue)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Iconify icon="mingcute:time-fill" />
                  </InputAdornment>
                ),
              }}
            />
            <Field.Text
              name="work_schedule.endTime"
              label="Кінець"
              inputProps={{ maxLength: 5 }}
              onInput={formatTimeOnInput}
              onBlur={(e) => validateTimeOnBlur<CategoryTimeSettingsSchemaType>(e, setValue)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Iconify icon="mingcute:time-fill" />
                  </InputAdornment>
                ),
              }}
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button
            variant="contained"
            onClick={() => {
              reset();
              onClose();
            }}
            color="error"
          >
            Скасувати
          </Button>

          <LoadingButton
            type="submit"
            variant="contained"
            loading={isSubmitting}
            aria-hidden="false"
          >
            Зберегти
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
