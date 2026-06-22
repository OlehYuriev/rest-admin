export type TDayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export type TSchedule = {
  id: string;
  name: string;
  scheduleType: 'show_only' | 'hide_during';
  daysOfWeek: TDayOfWeek[];
  startTime: string;
  endTime: string;
};
