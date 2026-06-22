// => request placed at the top
import type { IZone } from 'src/types/zone';
import type { EventDropArg } from '@fullcalendar/core';
import type { IWorkingHours } from 'src/types/about-general-info';
import type { EventResizeDoneArg } from '@fullcalendar/interaction';
import type { ICalendarEvent, ICalendarFilters } from 'src/types/reservation';

import dayjs from 'dayjs';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Dialog from '@mui/material/Dialog';
import { useTheme } from '@mui/material/styles';
import { Box, Chip, Button } from '@mui/material';
import DialogTitle from '@mui/material/DialogTitle';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';

import { handleError } from 'src/utils/errorHandler';
import { fDate, fIsAfter } from 'src/utils/format-time';

import { DashboardContent } from 'src/layouts/dashboard';
import { fetchReservation, updateReservation, type TReservationParams } from 'src/api/reservation';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { useEvent } from '../hooks/use-event';
import { CalendarForm } from '../calendar-form';
import { useCalendar } from '../hooks/use-calendar';
import { CalendarFilters } from '../calendar-filters';
import { CalendarBookings } from '../calendar-bookings';
import { generateResources } from '../utils/generate-resources';
import { fetchRestaurantAndZones } from '../api/fetch-restaurant-and-zones';
import {
  generateEventUpdate,
  applyFilterReservation,
  transformReservationData,
} from '../utils/utils';

export function CalendarView() {
  const theme = useTheme();

  const [events, setEvents] = useState<ICalendarEvent[]>([]);
  const openFilters = useBoolean();
  const [workingHours, setWorkingHours] = useState<IWorkingHours[] | []>([]);

  const [zonesTables, setZonesTables] = useState<IZone[]>([]);
  const [loading, setLoading] = useState(true);

  const {
    calendarRef,
    //
    view,
    date,
    //
    onDatePrev,
    onDateNext,
    onDateToday,
    onDropEvent,
    onChangeView,
    onSelectRange,
    onClickEvent,
    onResizeEvent,
    onInitialView,
    //
    openForm,
    onOpenForm,
    onCloseForm,
    //
    selectEventId,
    selectedRange,
    //
    onClickEventInFilters,
    tabFormValue,
    setTabFormValue,
  } = useCalendar(zonesTables);

  const currentDayInfo = useMemo(() => {
    const weekdaysDate = dayjs(date).locale('en');
    const weekday = weekdaysDate.format('dddd').toLowerCase();
    return workingHours.find((info) => info.dayOfWeek === weekday) || null;
  }, [date, workingHours]);
  const memoResources = useMemo(() => generateResources(zonesTables), [zonesTables]);
  const filters = useSetState<ICalendarFilters>({
    startDate: null,
    endDate: null,
    phone: '',
    number: '',
  });

  const params = useMemo(() => {
    const computedParams: TReservationParams = {
      lang: 'ua',
      date: fDate(date, 'YYYY-MM-DD'),
    };
    if (filters.state.number.trim()) {
      computedParams.search = filters.state.number.trim();
    }
    return computedParams;
  }, [date, filters.state.number]);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);

      const responseReservation = await fetchReservation(params);
      const transformedData = transformReservationData(responseReservation.data);

      setEvents(transformedData);
    } catch (error) {
      console.error('Помилка', error);
    } finally {
      setLoading(false);
    }
  }, [params]);

  const fetchRestaurantAndZonesData = useCallback(async () => {
    try {
      const { restaurant, zones } = await fetchRestaurantAndZones();
      setZonesTables(zones);
      setWorkingHours(restaurant.work_schedule);
    } catch (error) {
      console.error('Помилка', error);
    }
  }, []);

  useEffect(() => {
    fetchRestaurantAndZonesData();
  }, [fetchRestaurantAndZonesData]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  function updateEvent(eventData: Partial<ICalendarEvent>) {
    setEvents((prevEvents) =>
      prevEvents.map((event) => (event.id === eventData.id ? { ...event, ...eventData } : event))
    );
  }

  const dateError = fIsAfter(filters.state.startDate, filters.state.endDate);

  const currentEvent = useEvent(events, selectEventId, selectedRange, openForm);

  useEffect(() => {
    onInitialView();
  }, [onInitialView]);

  const canReset =
    (!!filters.state.startDate && !!filters.state.endDate) ||
    !!filters.state.phone.length ||
    !!filters.state.number.length;

  const dataFiltered = useMemo(
    () =>
      applyFilterReservation({
        inputData: events,
        filters: filters.state,
        dateError,
      }),
    [events, filters.state, dateError]
  );

  const flexProps = useMemo(
    () => ({ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }),
    []
  );

  const handleDropEvent = useCallback(
    async (arg: EventDropArg) => {
      const { event, newResource } = arg;

      const updateItem = generateEventUpdate(event, newResource);

      try {
        await updateReservation(event.id, updateItem);
        onDropEvent(arg, updateEvent);
        toast.success('Відредаговано успішно!');
      } catch (error) {
        console.error(error);
        handleError(error);
      }
    },
    [onDropEvent]
  );

  const handleResizeEvent = useCallback(
    async (arg: EventResizeDoneArg) => {
      const { event } = arg;
      const updateItem = generateEventUpdate(event);

      try {
        await updateReservation(event.id, updateItem);

        onResizeEvent(arg, updateEvent);
        toast.success('Відредаговано успішно!');
      } catch (error) {
        console.error(error);
        handleError(error);
      }
    },
    [onResizeEvent]
  );

  return (
    <>
      <DashboardContent maxWidth="xl" sx={{ ...flexProps }}>
        <CustomBreadcrumbs
          heading="Усі бронювання"
          links={[{ name: 'Головна', href: paths.dashboard.root }, { name: 'Усі бронювання' }]}
          action={
            <Box
              sx={{
                display: 'inline-flex',
                gap: 2,
                flexDirection: { xs: 'column', sm: 'row' },
              }}
            >
              <Button
                variant="outlined"
                component={RouterLink}
                href={paths.dashboard.about.tablePlanner}
              >
                Налаштування столів
              </Button>
              <Button
                variant="contained"
                startIcon={<Iconify icon="mingcute:add-line" />}
                onClick={onOpenForm}
              >
                Додати бронювання
              </Button>
            </Box>
          }
        />

        <CalendarBookings
          flexProps={flexProps}
          date={date}
          view={view}
          canReset={canReset}
          loading={loading}
          onDateNext={onDateNext}
          onDatePrev={onDatePrev}
          openFilters={openFilters.onTrue}
          onChangeView={onChangeView}
          onDateToday={onDateToday}
          calendarRef={calendarRef}
          resources={memoResources}
          dataFiltered={dataFiltered}
          onSelectRange={onSelectRange}
          onClickEvent={onClickEvent}
          onDropEvent={handleDropEvent}
          onResizeEvent={handleResizeEvent}
          currentDayInfo={currentDayInfo}
          setTabFormValue={setTabFormValue}
        />
      </DashboardContent>

      <Dialog
        fullWidth
        maxWidth="md"
        open={openForm}
        onClose={onCloseForm}
        transitionDuration={{
          enter: theme.transitions.duration.shortest + 180,
          exit: theme.transitions.duration.shortest - 80,
        }}
        PaperProps={{
          sx: {
            display: 'flex',
            overflow: 'hidden',
            flexDirection: 'column',

            '& form': {
              minHeight: 0,
              display: 'flex',
              flex: '1 1 auto',
              flexDirection: 'column',
            },
          },
        }}
      >
        <DialogTitle sx={{ minHeight: 76 }}>
          {openForm && (
            <>
              {' '}
              {currentEvent?.id ? 'Редагувати' : 'Нове'} бронювання{' '}
              {currentEvent?.id && (
                <Chip label={currentEvent?.number} variant="soft" size="medium" />
              )}
            </>
          )}
        </DialogTitle>

        <CalendarForm
          currentEvent={currentEvent}
          onClose={onCloseForm}
          zonesTables={zonesTables}
          fetchData={fetchData}
          tabFormValue={tabFormValue}
        />
      </Dialog>
      <CalendarFilters
        events={dataFiltered}
        filters={filters}
        open={openFilters.value}
        onClose={openFilters.onFalse}
        onClickEvent={onClickEventInFilters}
      />
    </>
  );
}
