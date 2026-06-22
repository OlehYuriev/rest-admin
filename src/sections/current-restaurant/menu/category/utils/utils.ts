import type { TSchedule, TDayOfWeek } from 'src/types/schedule';
import type { ITranslation, IMenuCategoryItem } from 'src/types/menu-category';

import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import { weekDays } from '../constants';

// ----------------------------------------------------------------------

export function categoryValues(currentData?: IMenuCategoryItem | null) {
  return {
    translations: TRANSLATION_LANGUAGES.reduce(
      (acc, lang) => {
        const translation = currentData?.translations[lang.code];
        acc[lang.code] = {
          name: translation?.name.trim() || '',
        };
        return acc;
      },
      {} as Record<string, { name: string }>
    ),

    priority: currentData?.priority ? currentData?.priority.toString() : '1',
  };
}

// ----------------------------------------------------------------------

export const isAllowedCategory = (item?: { translations?: Record<string, ITranslation> }) =>
  !(
    item?.translations?.ua?.name === 'Страви без категорії' ||
    item?.translations?.en?.name === 'No category dishes'
  );

export const getCategoryTimeSettingValues = (currentUser?: TSchedule) => ({
  name: currentUser?.name || '',
  scheduleType: currentUser?.scheduleType || 'show_only',
  work_schedule: {
    startTime: currentUser?.startTime.slice(0, 5) || '',
    endTime: currentUser?.endTime.slice(0, 5) || '',
  },
  daysOfWeek: Object.fromEntries(
    weekDays.map((day) => [day, currentUser?.daysOfWeek?.includes(day) ?? false])
  ) as Record<TDayOfWeek, boolean>,
});
