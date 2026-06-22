import type { ICalendarEvent, ICalendarRange } from 'src/types/reservation';

import dayjs from 'dayjs';
import { useMemo } from 'react';

export function useEvent(
  events: ICalendarEvent[],
  selectEventId: string,
  selectedRange: ICalendarRange,
  openForm: boolean
) {
  const currentEvent = events.find((event) => event.id === selectEventId);

  const defaultValues: Omit<ICalendarEvent, 'orders'> = useMemo(
    () => ({
      id: '',
      title: '',
      description: '',
      start: selectedRange ? selectedRange.start : dayjs().format(),
      end: selectedRange ? selectedRange.end : dayjs().format(),
      resourceId: selectedRange?.resourceId || '',
      phone: '',
      status: 'pre_order',
      table: selectedRange?.resourceId || '',
      zone: selectedRange?.resourceZoneId || '',
      guests: '',
      tabsterUser: undefined,
      number: '',
      tabserUserGuest: [],
    }),
    [selectedRange]
  );

  return useMemo(() => {
    if (!openForm) return undefined;
    if (currentEvent || selectedRange) {
      return { ...defaultValues, ...currentEvent };
    }
    return defaultValues;
  }, [currentEvent, defaultValues, openForm, selectedRange]);
}
