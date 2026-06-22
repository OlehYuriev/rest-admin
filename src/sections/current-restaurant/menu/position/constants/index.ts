import type { IHeadPosition } from '../type';

export const POSITION_STATUS_OPTIONS = [
  { value: '0', label: 'Опубліковано' },
  { value: '1', label: 'Сховано' },
];
export const STATUS_OPTIONS = [{ value: 'all', label: 'Усі' }, ...POSITION_STATUS_OPTIONS];

export const HEAD_POSItION: IHeadPosition[] = [
  {
    id: 'translations.ua.name',
    label: 'Назва позиції',
    minWidth: 380,
    alwaysVisible: true,
  },
  {
    id: 'weight_flag',
    label: 'Вагова позиція',
    align: 'center',
    minWidth: 150,
    visible: false,
  },
  {
    id: 'modifier_groups',
    label: 'Модифікатори',
    align: 'center',
    visible: false,
  },

  {
    id: 'category_id',
    label: 'Категорія',
    minWidth: 150,
    visible: true,
  },
  {
    id: 'info',
    label: '% Заповнення',
    minWidth: 200,
    align: 'center',
    visible: true,
  },
  {
    id: 'created',
    label: 'Дата додавання',
    align: 'center',
    minWidth: 180,
    visible: false,
  },
  {
    id: 'synchronized',
    label: 'Дата останьої синхронізації',
    align: 'center',
    minWidth: 250,
    visible: false,
  },
  {
    id: 'updated',
    label: 'Дата оновлення',
    align: 'center',
    minWidth: 180,
    visible: false,
  },
  {
    id: 'price',
    label: 'Ціна',
    minWidth: 150,
    visible: true,
  },
  {
    id: 'merchantType',
    label: 'ФОП/ТОВ',
    minWidth: 150,
    visible: false,
  },
  {
    id: 'dish_type',
    label: 'Тип страви',
    minWidth: 150,
    visible: false,
  },
  {
    id: 'status',
    label: 'Статус',
    visible: true,
  },
  {
    id: 'link',
    label: '',
    alwaysVisible: true,
  },
];

export const TYPE_DISH = [
  { value: 'Фастфуд', name: 'Фастфуд' },
  { value: 'Супи', name: 'Супи' },
  { value: 'Паста', name: 'Паста' },
  { value: 'Макарони та паста', name: 'Макарони та паста' },
  { value: 'Мʼясні страви', name: 'Мʼясні страви' },
  { value: 'Рибні страви', name: 'Рибні страви' },
  { value: 'Салати', name: 'Салати' },
  { value: 'Закуски', name: 'Закуски' },
  { value: 'Десерти', name: 'Десерти' },
  { value: 'Випічка', name: 'Випічка' },
  { value: 'Напої', name: 'Напої' },
  { value: 'Інше', name: 'Інше' },
];

export const BUSSNESS_TYPEH = [
  { value: 'ФОП', name: 'ФОП' },
  { value: 'ТОВ', name: 'ТОВ' },
];

export const requiredFields: string[] = [
  'translations.ua.name',
  'translations.ua.description',
  'translations.en.name',
  'translations.en.description',
  'dish_image.m',
  'category_id',
  'merchantType',
  'dish_type',
  'weight',
  'cooking_time',
];
