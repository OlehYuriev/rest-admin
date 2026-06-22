export const EMPLOYEE_STATUS = {
  Active: 'active',
  Blocked: 'blocked',
  DeletedInPoster: 'deleted_in_poster',
  All: 'all',
} as const;

export type TStatusEmployee = (typeof EMPLOYEE_STATUS)[keyof typeof EMPLOYEE_STATUS];

// ----------------------------------------------------------------------

export const STATUS_OPTIONS_EMPLOYEE = [
  { value: EMPLOYEE_STATUS.All, label: 'Усі' },
  { value: EMPLOYEE_STATUS.DeletedInPoster, label: 'Видалені' },
];

// ----------------------------------------------------------------------

export const _position = [
  { value: 'admin', label: 'Адміністратор залу' },
  { value: 'waiter', label: 'Офіціант' },
  { value: 'cook', label: 'Кухар' },
  { value: 'boss', label: 'Власник' },
  { value: 'barmen', label: 'Бармен' },
];

// ----------------------------------------------------------------------

export const employeeHeadCells = [
  {
    id: 'name',
    label: 'ПІБ',
  },
  {
    id: 'phone',
    label: 'Телефон',
  },
  {
    id: 'externalRoleName',
    label: 'Посада',
  },
  {
    id: 'telegramId',
    label: 'Telegram Id',
    minWidth: 150,
  },
  {
    id: 'status',
    label: 'Статус',
  },
  {
    id: 'isDefaultForPoster',
    label: 'Прийом попереднього замовлення',
    minWidth: 300,
    align: 'center',
  },
  {
    id: 'link',
    label: '',
  },
];

// ----------------------------------------------------------------------

export const employeeRoleHeadCells = [
  {
    id: 'role',
    label: 'Назва посади',
    width: { xs: 'auto', lg: '30%' },
  },
  /*   {
    id: 'card',
    label: 'Карта для чайових',
  }, */
  {
    id: 'count',
    label: 'Кіль-ть осіб',
  },

  {
    id: 'position_status',
    label: 'Статус',
  },
  {
    id: 'link',
    label: '',
  },
];
