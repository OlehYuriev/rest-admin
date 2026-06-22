import type { Dispatch, RefObject, SetStateAction } from 'react';
import type { IWorkingHours } from 'src/types/about-general-info';
import type { EventResizeDoneArg } from '@fullcalendar/interaction';
import type { ICalendarView, ICalendarEvent } from 'src/types/reservation';
import type { EventDropArg, DateSelectArg, EventClickArg } from '@fullcalendar/core';

import { memo, useMemo } from 'react';
import listPlugin from '@fullcalendar/list';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import timelinePlugin from '@fullcalendar/timeline';
import ukLocale from '@fullcalendar/core/locales/uk';
import interactionPlugin from '@fullcalendar/interaction';
import resourceTimelinePlugin from '@fullcalendar/resource-timeline';

import { Box, Card } from '@mui/material';

import { StyledCalendar } from './styles';
import { CalendarToolbar } from './calendar-toolbar';
import { CalendarIndicator } from './calendar-indicator';
import { CalendarEventContent } from './calendar-event-content';

type flexProps = {
  flex: string;
  display: string;
  flexDirection: string;
};
type Resources = {
  id: string;
  zone: string;
  table: string;
}[];
type Props = {
  flexProps: flexProps;
  date: Date;
  view: ICalendarView;
  canReset: boolean;
  loading: boolean;
  onDateNext: () => void;
  onDatePrev: () => void;
  openFilters: () => void;
  onChangeView: (newView: ICalendarView) => void;
  onDateToday: () => void;
  calendarRef: RefObject<FullCalendar>;
  resources: Resources;
  dataFiltered: ICalendarEvent[];
  onSelectRange: (arg: DateSelectArg) => void;
  onClickEvent: (arg: EventClickArg) => void;
  onDropEvent: (arg: EventDropArg) => void;
  onResizeEvent: (arg: EventResizeDoneArg) => void;
  currentDayInfo: IWorkingHours | null;
  setTabFormValue: Dispatch<SetStateAction<string>>;
};
export const CalendarBookings = memo(
  ({
    flexProps,
    date,
    view,
    canReset,
    loading,
    onDateNext,
    onDatePrev,
    openFilters,
    onChangeView,
    onDateToday,
    calendarRef,
    resources,
    dataFiltered,
    onSelectRange,
    onClickEvent,
    onDropEvent,
    onResizeEvent,
    currentDayInfo,
    setTabFormValue,
  }: Props) => {
    const currentTime = useMemo(() => new Date(), []);

    const showNowIndicator = useMemo(() => {
      const now = currentTime.getHours();
      const minTime = parseInt(currentDayInfo?.openTime.split(':')[0] || '0', 10);
      const maxTime = parseInt(currentDayInfo?.closeTime.split(':')[0] || '24', 10);

      return now >= minTime && now <= maxTime;
    }, [currentTime, currentDayInfo]);

    function roundDownToHalfHour(): string {
      const minutes = date.getMinutes();

      const roundedMinutes = minutes < 30 ? 0 : 30;
      currentTime.setMinutes(roundedMinutes);
      currentTime.setSeconds(0);
      currentTime.setMilliseconds(0);

      const hours = currentTime.getHours().toString().padStart(2, '0');
      const mins = currentTime.getMinutes().toString().padStart(2, '0');

      return `${hours}:${mins}:00`;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const initialScrollTime = useMemo(() => roundDownToHalfHour(), []);
    return (
      <Card sx={{ ...flexProps, minHeight: '65vh' }}>
        <StyledCalendar sx={{ ...flexProps, '.fc.fc-media-screen': { flex: '1 1 auto' } }}>
          <CalendarToolbar
            date={date}
            view={view}
            canReset={canReset}
            loading={loading}
            onNextDate={onDateNext}
            onPrevDate={onDatePrev}
            onToday={onDateToday}
            onChangeView={onChangeView}
            onOpenFilters={openFilters}
          />
          <Box sx={{ position: 'relative' }}>
            <FullCalendar
              nowIndicator={showNowIndicator}
              nowIndicatorClassNames="indicator-container-time"
              nowIndicatorContent={<CalendarIndicator loading={loading} />}
              locales={[ukLocale]}
              locale="uk"
              editable={!currentDayInfo?.is_closed}
              slotMinTime={currentDayInfo?.openTime || '09:00:00'}
              slotMaxTime={currentDayInfo?.closeTime || '23:00:00'}
              slotDuration="00:30:00"
              slotLabelInterval="00:30:00"
              weekends
              droppable
              selectable
              longPressDelay={300}
              rerenderDelay={10}
              allDayMaintainDuration
              eventResizableFromStart
              ref={calendarRef}
              initialDate={date}
              initialView={view}
              aspectRatio={3}
              scrollTime={initialScrollTime}
              resourceAreaColumns={[
                {
                  group: true,
                  field: 'zone',
                  headerContent: 'Зал',
                },
                {
                  field: 'table',
                  headerContent: 'Стіл',
                },
              ]}
              eventOverlap={false}
              resources={resources}
              eventDisplay="block"
              events={dataFiltered}
              headerToolbar={false}
              eventContent={(eventInfo) => (
                <CalendarEventContent
                  eventInfo={eventInfo}
                  resources={resources}
                  setTabFormValue={setTabFormValue}
                  onClickEvent={onClickEvent}
                />
              )}
              eventAllow={(dropInfo) => {
                if (currentDayInfo?.is_closed) return false;
                const now = new Date();
                const dropStart = new Date(dropInfo.start);

                return dropStart >= now;
              }}
              select={onSelectRange}
              eventClick={(arg) => {
                setTabFormValue('info');
                onClickEvent(arg);
              }}
              eventDrop={(arg) => {
                onDropEvent(arg);
              }}
              eventResize={(arg) => {
                onResizeEvent(arg);
              }}
              plugins={[
                listPlugin,
                dayGridPlugin,
                timelinePlugin,
                timeGridPlugin,
                interactionPlugin,
                resourceTimelinePlugin,
              ]}
            />
            {currentDayInfo?.is_closed && (
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(255,255,255,0.8)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  zIndex: 10,
                }}
              >
                Вихідний день
              </Box>
            )}
          </Box>
        </StyledCalendar>
      </Card>
    );
  }
);
