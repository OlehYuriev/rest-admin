import { paths } from 'src/routes/paths';

import { IS_PROD } from 'src/constants';
import { CONFIG } from 'src/config-global';

import { SvgColor } from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name: string) => (
  <SvgColor src={`${CONFIG.assetsDir}/assets/icons/navbar/${name}.svg`} />
);

const ICONS = {
  job: icon('ic-job'),
  blog: icon('ic-blog'),
  chat: icon('ic-chat'),
  mail: icon('ic-mail'),
  user: icon('ic-user'),
  users: icon('ic-users'),
  file: icon('ic-file'),
  lock: icon('ic-lock'),
  tour: icon('ic-tour'),
  order: icon('ic-order'),
  label: icon('ic-label'),
  blank: icon('ic-blank'),
  kanban: icon('ic-kanban'),
  folder: icon('ic-folder'),
  course: icon('ic-course'),
  banking: icon('ic-banking'),
  booking: icon('ic-booking'),
  invoice: icon('ic-invoice'),
  product: icon('ic-product'),
  calendar: icon('ic-calendar'),
  disabled: icon('ic-disabled'),
  external: icon('ic-external'),
  menuItem: icon('ic-menu-item'),
  ecommerce: icon('ic-ecommerce'),
  analytics: icon('ic-analytics'),
  dashboard: icon('ic-dashboard'),
  parameter: icon('ic-parameter'),
  about: icon('ic-about'),
  setting: icon('ic-setting'),
};

// ----------------------------------------------------------------------

export const baseNavData = [
  {
    subheader: 'Обраний Заклад',
    items: [
      { title: 'Головна', path: paths.dashboard.root, icon: ICONS.dashboard },

      { title: 'Список бронювань', path: paths.dashboard.reservations, icon: ICONS.calendar },
      {
        title: 'Відвідувачі закладу',
        path: paths.dashboard.visitors.root,
        icon: ICONS.users,
      },
      {
        title: 'Список чеків',
        path: paths.dashboard.receipt.root,
        icon: ICONS.blank,
      },

      {
        title: 'Про заклад',
        path: paths.dashboard.about.root,
        icon: ICONS.about,
        children: [
          { title: 'Загальна інформація', path: paths.dashboard.about.root },
          { title: 'Працівники', path: paths.dashboard.about.employee },
          { title: 'Посада', path: paths.dashboard.about.employeeRole },
          { title: 'Розташування столів', path: paths.dashboard.about.tablePlanner },
          { title: 'Інтеграції', path: paths.dashboard.about.integration },
        ],
      },
      {
        title: 'Меню',
        path: paths.dashboard.menu.root,
        icon: ICONS.ecommerce,
        children: [
          { title: 'Категорії', path: paths.dashboard.menu.root },
          { title: 'Позиції', path: paths.dashboard.menu.position },
          ...(!IS_PROD
            ? [{ title: 'Напівфабрикати', path: paths.dashboard.menu.prepackList }]
            : []),
        ],
      },
    ],
  },
];
