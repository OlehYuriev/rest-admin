export const DAYS_OF_WEEK = [
  { ua: 'Понеділок', en: 'monday' },
  { ua: 'Вівторок', en: 'tuesday' },
  { ua: 'Середа', en: 'wednesday' },
  { ua: 'Четвер', en: 'thursday' },
  { ua: 'П’ятниця', en: 'friday' },
  { ua: 'Субота', en: 'saturday' },
  { ua: 'Неділя', en: 'sunday' },
];

export const maxFiles = 7;

enum RestaurantTypeEnum {
  RESTAURANT = 'RESTAURANT',
  CAFFE = 'CAFFE', // кафе
  BAR = 'BAR',
  FAST_FOOD = 'FAST_FOOD',
  CONFECTIONARY_SHOP = 'CONFECTIONARY_SHOP',
  CAFE = 'CAFE', // кав"ярня
  DRIVE = 'DRIVE', // заклад по дорозі
  OTHER = 'OTHER',
}

export const _typeRestaurant = [
  {
    value: RestaurantTypeEnum.CAFFE,
    label: 'Кафе',
  },
  {
    value: RestaurantTypeEnum.RESTAURANT,
    label: 'Ресторан',
  },
  {
    value: RestaurantTypeEnum.BAR,
    label: 'Бар',
  },
  {
    value: RestaurantTypeEnum.FAST_FOOD,
    label: 'Фаст-фуд',
  },
  {
    value: RestaurantTypeEnum.CONFECTIONARY_SHOP,
    label: 'Кондитерська',
  },
  {
    value: RestaurantTypeEnum.CAFE,
    label: `Кав'ярня`,
  },
  {
    value: RestaurantTypeEnum.DRIVE,
    label: `Заклад по дорозі`,
  },
  {
    value: RestaurantTypeEnum.OTHER,
    label: `Інший формат громадського харчування`,
  },
];

export const PREORDER_ALLOW_DAYS = [
  {
    value: 0,
    label: 'Немає попереднього замовлення',
  },
  {
    value: 1,
    label: 'Лише в день бронювання',
  },
  {
    value: 2,
    label: 'Доступно за 1 день до бронювання',
  },
  {
    value: 3,
    label: 'Доступно за 2 дні до бронювання',
  },
  {
    value: 4,
    label: 'Доступно за 3 дні до бронювання',
  },
  {
    value: 6,
    label: 'Доступно за 5 днів до бронювання',
  },
  {
    value: 8,
    label: 'Доступно за 7 днів до бронювання',
  },
  {
    value: 31,
    label: 'Доступно за 30 днів до бронювання',
  },
];
