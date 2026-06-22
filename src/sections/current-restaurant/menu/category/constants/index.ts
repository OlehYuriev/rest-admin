import type { TDayOfWeek } from 'src/types/schedule';

export const HEAD_CATEGORY_TIME_SETTINGS = [
  {
    id: 'index',
    label: '№',
  },
  {
    id: 'name',
    label: 'Назва розкладу',
  },
  {
    id: 'scheduleType',
    label: 'Тип правила',
  },

  {
    id: 'TDayOfWeek',
    label: 'Дні тижня',
  },
  {
    id: 'startTime',
    label: 'Інтервал',
  },

  {
    id: 'link',
    label: '',
  },
];

export const DAY_OF_WEEK_SHORT_UA: Record<TDayOfWeek, string> = {
  monday: 'Пн',
  tuesday: 'Вт',
  wednesday: 'Ср',
  thursday: 'Чт',
  friday: 'Пт',
  saturday: 'Сб',
  sunday: 'Нд',
};

// ----------------------------------------------------------------------

export const weekDays = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
] as const;

// ----------------------------------------------------------------------

export const usersHeadCells = [
  {
    id: 'translations.ua.name',
    label: 'Назва категорії',
    width: 1,
    minWidth: 200,
  },
  {
    id: 'scheduled',
    label: 'Розклад',
    minWidth: 150,
    align: 'center',
  },
  {
    id: 'positionsCount',
    label: 'К-ть позицій',
    minWidth: 150,
    align: 'center',
  },
  {
    id: 'priority',
    label: 'Сортування',
  },

  {
    id: 'status',
    label: 'Статус',
  },
  {
    id: 'link',
    label: '',
  },
];

// ----------------------------------------------------------------------

export const _status = [
  { value: 'open', label: 'Опубліковано' },
  { value: 'hidden', label: 'Сховано' },
];
