import type { IZone } from 'src/types/zone';
import type { TVisitorsItem } from 'src/types/visitors';
import type { ICalendarEvent, TReservationStatus } from 'src/types/reservation';

import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

import { Box, Chip, Stack, Avatar, Button, useTheme, MenuItem, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { limitToNumericInput } from 'src/utils/format-number';

import { Field } from 'src/components/hook-form';
import { AnimateAvatar } from 'src/components/animate';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { LoadingScreen } from 'src/components/loading-screen';

import { _hoursReservation, _statusReservation } from './utils/utils';

type TUser = Omit<TVisitorsItem, 'receipts_count'>;
type Props = {
  currentEvent?: ICalendarEvent;
  zonesTables: IZone[];
  selectedZone: IZone | undefined;
  errorGuests: number;
  user: false | TUser;
  isLoading: boolean;
  checkPhoneNumber: () => Promise<void>;
  handleStatusReservation: (status: TReservationStatus) => Promise<void>;
};

export function CalendarInfoAboutForm({
  currentEvent,
  zonesTables,
  selectedZone,
  errorGuests,
  user,
  isLoading,
  checkPhoneNumber,
  handleStatusReservation,
}: Props) {
  const theme = useTheme();
  const confirm = useBoolean();

  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();
  const guestsError = errors.guests;

  const guests = watch('guests');

  const zones = zonesTables.map((zone) => ({
    value: zone.id,
    label: zone.translations.ua.name || '',
  }));

  const tables = useMemo(
    () =>
      selectedZone
        ? selectedZone.tables.map((table) => ({
            value: table.id || '',
            label: table.translations.ua?.name || '',
          }))
        : [],
    [selectedZone]
  );

  const handleChangeZone = (event: React.ChangeEvent<{ value: string }>) => {
    const newZoneID = event.target.value;
    setValue('zone', newZoneID);
    setValue('table', '');
  };

  const handleChangeStatus = (event: React.ChangeEvent<{ value: string }>) => {
    const newStatus = event.target.value;
    const hasUnfinishedOrders = currentEvent?.orders?.some((order) => order.status !== 'FINISHED');
    if (newStatus === 'finished' && hasUnfinishedOrders) {
      confirm.onTrue();
    } else {
      setValue('status', newStatus);
    }
  };

  return (
    <>
      {isLoading ? (
        <Box
          sx={{
            height: 'calc(100vh - 340px)',
          }}
        >
          <LoadingScreen />
        </Box>
      ) : (
        <Stack spacing={3}>
          <Typography sx={{ fontWeight: 'bold' }}>Гість</Typography>
          <Box
            rowGap={3}
            columnGap={2}
            display="grid"
            gridTemplateColumns={{
              xs: 'repeat(1, 1fr)',
              md: currentEvent?.tabsterUser || user ? '92px  1fr' : '1fr',
            }}
            sx={{ mt: 1, alignItems: 'end' }}
          >
            {(currentEvent?.tabsterUser || user) && (
              <AnimateAvatar
                width={92}
                slotProps={{
                  avatar: {
                    src: currentEvent?.tabsterUser?.avatar?.m || (user && user?.avatar?.m) || '',
                    alt: currentEvent?.title || '',
                  },
                  overlay: {
                    border: 1,
                    spacing: 2,
                    color: `conic-gradient(${theme.vars.palette.primary.main}, ${theme.vars.palette.warning.main}, ${theme.vars.palette.primary.main})`,
                  },
                }}
              />
            )}
            <Box
              rowGap={4}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: '1fr 1fr' }}
              sx={{ mt: 1, alignItems: 'end' }}
            >
              <Box>
                <Chip
                  label={
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        columnGap: 1,
                      }}
                    >
                      <Box
                        component="span"
                        sx={{
                          width: 16,
                          height: 16,
                          borderRadius: '50%',
                          borderWidth: '5px',
                          borderStyle: 'solid',
                          display: 'inline-block',
                        }}
                      />
                      <Box component="span">
                        {currentEvent?.tabsterUser || user
                          ? 'Користувач TABSTER'
                          : 'Не користувач TABSTER'}
                      </Box>
                    </Box>
                  }
                  color={currentEvent?.tabsterUser || user ? 'primary' : 'warning'}
                  variant="soft"
                  size="small"
                  sx={{ mb: 2 }}
                />
                <Field.Phone
                  name="phone"
                  label="Телефон"
                  country="UA"
                  disabled={!!currentEvent?.tabsterUser}
                  onBlur={checkPhoneNumber}
                />
              </Box>
              <Field.Text name="title" label="Імʼя" disabled={!!currentEvent?.tabsterUser} />
            </Box>
          </Box>
          {currentEvent?.tabsterUser && currentEvent?.tabserUserGuest.length > 0 && (
            <>
              <Typography sx={{ fontWeight: 'bold', mt: 2 }}>
                Компанія (Підтвердили / Усього)
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', columnGap: 2 }}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {currentEvent?.tabserUserGuest.map((guest) => (
                    <Chip
                      avatar={
                        <Avatar
                          sizes="small"
                          src={guest.avatar?.m || ''}
                          sx={{ width: 24, height: 24 }}
                        />
                      }
                      label={guest.name || ''}
                      variant="soft"
                      size="medium"
                      sx={{
                        textDecoration: 'underline',
                        textUnderlineOffset: 4,
                        textDecorationThickness: 2,
                      }}
                    />
                  ))}
                </Box>
                <Box sx={{ fontWeight: 'bold' }}>
                  <Box component="span" sx={{ fontWeight: 'normal' }}>
                    3
                  </Box>
                  /{currentEvent?.tabserUserGuest.length}
                </Box>
              </Box>
            </>
          )}
          <Typography sx={{ fontWeight: 'bold' }}>Параметри бронювання</Typography>
          <Box
            rowGap={4}
            columnGap={2}
            display="grid"
            gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: '110px 1fr 1fr' }}
          >
            <Field.Text
              name="guests"
              label="Кількість осіб"
              onInput={(e) => limitToNumericInput(e, 4)}
              error={Number(guests) > errorGuests || !!guestsError}
              helperText={Number(guests) > errorGuests ? `Макс. кількість ${errorGuests}` : null}
            />
            <Field.Select name="zone" label="Зал" onChange={handleChangeZone}>
              {zones.map((item) => (
                <MenuItem key={item.value} value={item.value}>
                  {item.label}
                </MenuItem>
              ))}
            </Field.Select>
            <Field.Select name="table" label="№ Столу">
              {tables.map((table) => (
                <MenuItem key={table.value} value={table.value}>
                  {table.label}
                </MenuItem>
              ))}
            </Field.Select>
          </Box>

          <Box
            rowGap={3}
            columnGap={2}
            display="grid"
            gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}
            sx={{ mt: 1 }}
          >
            <Field.MobileDateTimePicker name="start" label="Початок" format="DD/MM/YYYY HH:mm" />

            <Field.Select name="end" label="Години бронювання">
              {_hoursReservation.map((item) => (
                <MenuItem key={item.value || '60'} value={item.value}>
                  {item.label || '1 год'}
                </MenuItem>
              ))}
            </Field.Select>
          </Box>

          <Field.Select
            name="status"
            label="Статус"
            onChange={handleChangeStatus}
            disabled={currentEvent?.status === 'active'}
            sx={{ mt: 1 }}
          >
            {_statusReservation.map((status) => (
              <MenuItem
                key={status.value}
                value={status.value}
                disabled={
                  status.value === 'archived' ||
                  (currentEvent?.status === 'finished' && status.value !== 'active') ||
                  (!currentEvent?.id && status.value !== 'active' && status.value !== 'pre_order')
                }
              >
                {status.label}
              </MenuItem>
            ))}
          </Field.Select>
          <Field.Text
            name="description"
            label="Коментар"
            multiline
            rows={4}
            sx={{ mt: 1 }}
            disabled={!!currentEvent?.tabsterUser}
          />
        </Stack>
      )}
      <ConfirmDialog
        open={confirm.value}
        onClose={() => {
          setValue('status', currentEvent?.status);
          confirm.onFalse();
        }}
        title="Гість ще не закрив чек. Впевнені , що хочете завершити бронювання?"
        action={
          <Button
            type="submit"
            variant="contained"
            color="error"
            onClick={() => {
              handleStatusReservation('finished');
              confirm.onFalse();
            }}
          >
            Завершити бронювання
          </Button>
        }
      />
    </>
  );
}
