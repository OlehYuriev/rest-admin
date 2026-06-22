import { useEffect } from 'react';
import { useWatch, useFormContext } from 'react-hook-form';

import { Grid, Typography, InputAdornment } from '@mui/material';

import { formatTimeOnInput, validateTimeOnBlur } from 'src/utils/format-time';

import { Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';

import type { GeneralInfoSchemaType } from './utils.ts/scheme';

type DayRowProps = {
  day: { en: string; ua: string };
  index: number;
};

export const DayRow = ({ day, index }: DayRowProps) => {
  const { setValue, clearErrors, control } = useFormContext();

  const isClosed = useWatch({
    control,
    name: `work_schedule.${index}.is_closed`,
  });

  useEffect(() => {
    if (isClosed) {
      clearErrors([`work_schedule.${index}.openTime`, `work_schedule.${index}.closeTime`]);
    }
  }, [isClosed, clearErrors, setValue, index]);

  return (
    <Grid container item key={day.en} spacing={3} sx={{ mb: 3 }} alignItems="center">
      <Grid item xs={2} sm={2} sx={{ alignSelf: 'center' }}>
        <Typography>{day.ua}</Typography>
      </Grid>
      <Grid item xs={12} sm={4}>
        <Field.Text
          name={`work_schedule.${index}.openTime`}
          label="Початок робочого дня"
          inputProps={{ maxLength: 5 }}
          onInput={formatTimeOnInput}
          onBlur={(e) => validateTimeOnBlur<GeneralInfoSchemaType>(e, setValue)}
          disabled={isClosed}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Iconify icon="mingcute:time-fill" />
              </InputAdornment>
            ),
          }}
        />
      </Grid>
      <Grid item xs={12} sm={4}>
        <Field.Text
          name={`work_schedule.${index}.closeTime`}
          label="Кінець робочого дня"
          inputProps={{ maxLength: 5 }}
          onInput={formatTimeOnInput}
          onBlur={(e) => validateTimeOnBlur<GeneralInfoSchemaType>(e, setValue)}
          disabled={isClosed}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Iconify icon="mingcute:time-fill" />
              </InputAdornment>
            ),
          }}
        />
      </Grid>
      <Grid item xs={12} sm={2}>
        <Field.Checkbox name={`work_schedule.${index}.is_closed`} label="Вихідний" />
      </Grid>
    </Grid>
  );
};
