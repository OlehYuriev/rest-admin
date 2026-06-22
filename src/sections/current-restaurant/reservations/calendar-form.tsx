import type { IZone } from 'src/types/zone';
import type { TVisitorsItem } from 'src/types/visitors';
import type { ICalendarEvent, TReservationStatus } from 'src/types/reservation';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { Tab, Tabs } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogActions from '@mui/material/DialogActions';

import { useTabs } from 'src/routes/hooks/use-tabs';

import { useBoolean } from 'src/hooks/use-boolean';

import { $api } from 'src/utils/axios';
import { endpoints } from 'src/utils/endpoints';
import { handleError } from 'src/utils/errorHandler';
import { fDate, fTime } from 'src/utils/format-time';

import {
  createReservation,
  updateReservation,
  type TInfoReservation,
  changeStatusReservation,
} from 'src/api/reservation';

import { toast } from 'src/components/snackbar';
import { Form } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { ConfirmDialog } from 'src/components/custom-dialog';

import { ReservationSchema } from './utils/schema';
import { calculateTimeDetails } from './utils/utils';
import { CalendarFormPreOrder } from './calendar-form-pre-order';
import { CalendarInfoAboutForm } from './calendar-info-about-form';

import type { ReservationSchemaType } from './utils/schema';

// ----------------------------------------------------------------------

const TABS = [
  {
    value: 'info',
    label: 'Інформація про бронювання',
    icon: <Iconify icon="solar:clock-circle-bold" width={24} />,
  },
  {
    value: 'pre-order',
    label: 'Замовлення',
    icon: <Iconify icon="solar:bill-list-bold" width={24} />,
  },
];

type TUser = Omit<TVisitorsItem, 'receipts_count'>;
type Props = {
  onClose: () => void;
  currentEvent?: ICalendarEvent;
  zonesTables: IZone[];
  fetchData: () => Promise<void>;
  tabFormValue: string;
};

export function CalendarForm({
  currentEvent,
  onClose,
  zonesTables,
  fetchData,
  tabFormValue,
}: Props) {
  const tabs = useTabs(tabFormValue);
  const confirm = useBoolean();
  const [user, setUser] = useState<TUser | false>(false);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {}, [fetchData]);
  const [errorGuests, setErrorGuests] = useState(0);

  const defaultValues = useMemo(
    () => ({
      ...currentEvent,
      end: '60',
    }),
    [currentEvent]
  );

  const methods = useForm<ReservationSchemaType>({
    mode: 'all',
    resolver: zodResolver(ReservationSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  useEffect(() => {
    if (!currentEvent) return;

    const { durationInMinutes } = calculateTimeDetails(
      currentEvent?.start as string,
      currentEvent?.end as string
    );
    setValue('end', durationInMinutes.toString());
  }, [currentEvent, setValue]);

  const zoneID = watch('zone');
  const currentTables = watch('table');
  const guests = watch('guests');
  const phone = watch('phone');
  const selectedZone = zonesTables.find((zone) => zone.id === zoneID);

  const checkPhoneNumber = useCallback(async () => {
    try {
      const response = await $api.post(endpoints.admin.user.checkNumber, { phone });

      setValue('title', response.data.name || currentEvent?.title || '');
      setUser(response.data);
    } catch (error) {
      console.log(error);
      setUser(false);
    }
  }, [currentEvent?.title, phone, setValue]);

  useEffect(() => {
    const checkPhone = async () => {
      if (currentEvent?.id && !currentEvent?.tabsterUser) {
        setIsLoading(true);
        await checkPhoneNumber();
        await fetchData();
        setIsLoading(false);
      } else {
        await fetchData();
      }
    };

    checkPhone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchData]);

  useEffect(() => {
    selectedZone?.tables.map((table) => {
      if (table.id === currentTables) {
        setErrorGuests((table?.min_seats ?? 0) + (table?.max_seats ?? 0) || 1);
      }
      return 0;
    });
  }, [currentTables, errorGuests, guests, selectedZone?.tables]);

  const handleStatusReservation = useCallback(
    async (status: TReservationStatus) => {
      if (!currentEvent) return;
      try {
        await changeStatusReservation(currentEvent.id, status);
        await fetchData();
        onClose();
        reset();
        toast.success(status === 'canceled' ? 'Скасовано успішно!' : 'Завершено успішно!');
      } catch (error) {
        console.error(error);
        handleError(error);
      }
    },
    [currentEvent, fetchData, onClose, reset]
  );

  const onSubmit = handleSubmit(async (data) => {
    const startDate = fDate(data?.start, 'YYYY-MM-DD');
    const startTime = fTime(data?.start, 'HH:mm');

    const reservationItem: Partial<TInfoReservation> = {
      user_name: data?.title,
      phone: data?.phone || '',
      table_id: data?.table,
      date: startDate,
      startTime,
      guests: Number(data?.guests),
      duration: Number(data?.end),
      description: data?.description,
      status: data?.status,
    };
    try {
      if (Number(guests) <= errorGuests) {
        if (currentEvent?.id) {
          reservationItem.zone_id = data?.zone;
          await updateReservation(currentEvent?.id, reservationItem);
          toast.success('Відредаговано успішно!');
        } else {
          await createReservation(reservationItem);
          toast.success('Створено успішно!');
        }
        await fetchData();
        onClose();
        reset();
      }
    } catch (error) {
      console.error(error);
      handleError(error);
    }
  });

  const handleChangeStatus = () => {
    const hasUnfinishedOrders = currentEvent?.orders?.some((order) => order.status !== 'FINISHED');
    if (hasUnfinishedOrders) {
      confirm.onTrue();
    } else {
      handleStatusReservation('finished');
    }
  };
  return (
    <>
      <Form methods={methods} onSubmit={onSubmit}>
        <Scrollbar
          sx={{
            bgcolor: 'background.neutral',
            '& .MuiFormHelperText-root': {
              position: 'absolute',
              bottom: '-1.5rem',
              textWrap: 'nowrap',
            },
          }}
        >
          <Box
            sx={{
              bgcolor: 'background.neutral',
              p: 3,
              minWidth: tabs.value === 'pre-order' ? 600 : 'auto',
            }}
          >
            <Tabs value={tabs.value} onChange={tabs.onChange} sx={{ mb: { xs: 3, md: 2 } }}>
              {TABS.map((tab) => (
                <Tab
                  key={tab.value}
                  label={tab.label}
                  icon={tab.icon}
                  value={tab.value}
                  disabled={
                    (!currentEvent?.id && tab.value === 'pre-order') ||
                    (!currentEvent?.tabsterUser && tab.value === 'pre-order')
                  }
                />
              ))}
            </Tabs>

            {tabs.value === 'info' && (
              <CalendarInfoAboutForm
                currentEvent={currentEvent}
                zonesTables={zonesTables}
                selectedZone={selectedZone}
                errorGuests={errorGuests}
                user={user}
                isLoading={isLoading}
                checkPhoneNumber={checkPhoneNumber}
                handleStatusReservation={handleStatusReservation}
              />
            )}
            {tabs.value === 'pre-order' && <CalendarFormPreOrder currentEvent={currentEvent} />}
          </Box>
        </Scrollbar>

        <DialogActions sx={{ flexShrink: 0, flexWrap: 'wrap', gap: 1 }}>
          <Box sx={{ flexGrow: 1 }} />

          <Button variant="outlined" color="inherit" onClick={onClose}>
            Відміна
          </Button>

          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            Зберегти
          </LoadingButton>
          {currentEvent?.id && currentEvent?.status === 'pre_order' && (
            <Button
              variant="outlined"
              color="error"
              onClick={() => handleStatusReservation('canceled')}
            >
              Скасувати бронювання
            </Button>
          )}
          {currentEvent?.id && currentEvent?.status === 'finished' && (
            <Button
              variant="outlined"
              color="success"
              onClick={() => handleStatusReservation('active')}
            >
              Зробити активним
            </Button>
          )}
          {currentEvent?.id && currentEvent?.status === 'active' && (
            <Button variant="contained" color="error" onClick={handleChangeStatus}>
              Завершити бронювання
            </Button>
          )}
        </DialogActions>
      </Form>

      <ConfirmDialog
        open={confirm.value}
        onClose={() => {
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
