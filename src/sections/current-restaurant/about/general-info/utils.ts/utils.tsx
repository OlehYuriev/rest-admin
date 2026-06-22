import type { IAboutGeneralInfo } from 'src/types/about-general-info';

import { filterImageIds } from 'src/utils/helper';

import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';
import {
  updateRestaurantData,
  uploadRestaurantLogo,
  uploadRestaurantImages,
} from 'src/api/restaurant';

import { Iconify } from 'src/components/iconify';

import { DAYS_OF_WEEK } from '../constant';

import type { GeneralInfoSchemaType } from './scheme';

export const TABS_GENERAL_INFO = [
  {
    value: 'general',
    label: 'Загальні',
    icon: <Iconify icon="icon-park-solid:success" width={24} />,
  },
  { value: 'params', label: 'Параметри', icon: <Iconify icon="ic:round-filter-list" width={24} /> },
  {
    value: 'workingHours',
    label: 'Години роботи',
    icon: <Iconify icon="mingcute:time-fill" width={24} />,
  },

  {
    value: 'social',
    label: 'Соціальні мережі',
    icon: <Iconify icon="tabler:heart-filled" width={24} />,
  },
];

// ----------------------------------------------------------------------

export function generalInfoValues(currentRestaurant?: IAboutGeneralInfo | null) {
  return {
    logo: currentRestaurant?.logo.s || '',

    translations: TRANSLATION_LANGUAGES.reduce(
      (acc, lang) => {
        const translation = currentRestaurant?.translations[lang.code];
        acc[lang.code] = {
          name: translation?.name || '',
          description: translation?.description || '',
        };
        return acc;
      },
      {} as Record<string, { name: string; description: string }>
    ),

    images: currentRestaurant?.images.map((img) => img) || [],
    is_reservation_available: currentRestaurant?.is_reservation_available || false,
    is_published: currentRestaurant?.is_reservation_available || false,
    restaurant_tags: currentRestaurant?.restaurant_tags || [],
    preorder_allow_days: currentRestaurant?.preorder_allow_days || 0,
    type: currentRestaurant?.type || '',
    address: {
      latitude:
        currentRestaurant?.address?.latitude !== null
          ? currentRestaurant?.address?.latitude.toString()
          : '0',
      longitude:
        currentRestaurant?.address?.longitude !== null
          ? currentRestaurant?.address?.longitude.toString()
          : '0',
      google_maps_link: currentRestaurant?.address?.google_maps_link || '',

      translations: TRANSLATION_LANGUAGES.reduce(
        (acc, lang) => {
          const translation = currentRestaurant?.address?.translations[lang.code];
          acc[lang.code] = {
            city: translation?.city || '',
            street: translation?.street || '',
          };
          return acc;
        },
        {} as Record<string, { city: string; street: string }>
      ),
    },
    wifi: {
      name: currentRestaurant?.wifi?.name || '',
      password: currentRestaurant?.wifi?.password || '',
    },
    phone: currentRestaurant?.phone || '',
    work_schedule: DAYS_OF_WEEK.map((day) => {
      const schedule = currentRestaurant?.work_schedule.find((s) => s.dayOfWeek === day.en);

      return {
        openTime: schedule?.openTime?.slice(0, 5) || '',
        closeTime: schedule?.closeTime?.slice(0, 5) || '',
        is_closed: schedule?.is_closed ?? false,
      };
    }),
    workingInBlackout: currentRestaurant?.workingInBlackout || false,
    social: {
      facebook: currentRestaurant?.social?.facebook || '',
      instagram: currentRestaurant?.social?.instagram || '',
      google: currentRestaurant?.social?.google || '',
      tiktok: currentRestaurant?.social?.tiktok || '',
      ourSite: currentRestaurant?.social?.ourSite || '',
    },
  };
}

// ----------------------------------------------------------------------

export const handleRestaurantSubmit = async (data: GeneralInfoSchemaType, published: boolean) => {
  try {
    const restaurantImageIds = filterImageIds(data?.images);
    const info = {
      restaurant_data: {
        translations: {
          ...data.translations,
          en: {
            name: !data?.translations?.en?.name
              ? data?.translations?.ua?.name
              : data?.translations?.en?.name,
            description: !data?.translations?.en?.description
              ? data?.translations?.ua?.description
              : data?.translations?.en?.description,
          },
        },
        wifi: data.wifi,
        restaurant_image_ids: restaurantImageIds,
        phone: data.phone,
        social: data.social,
        is_reservation_available: data.is_reservation_available,
        type: data.type,
        restaurant_tags: data.restaurant_tags.map((tag) => tag.id),
        preorder_allow_days: data.preorder_allow_days,
      },
      address: {
        translations: {
          ...data.address.translations,
          en: {
            city: !data?.address.translations?.en?.city
              ? data?.address?.translations?.ua?.city
              : data?.address?.translations?.en?.city,
            street: !data?.address?.translations?.en?.street
              ? data?.address?.translations?.ua?.street
              : data?.address?.translations?.en?.street,
          },
        },

        latitude: +data.address.latitude,
        longitude: +data.address.longitude,
        google_maps_link: data.address.google_maps_link,
      },
      work_schedule: DAYS_OF_WEEK.map((day, index) => {
        const schedule = data.work_schedule[index];

        return {
          dayOfWeek: day.en,
          openTime: schedule.openTime,
          closeTime: schedule.closeTime,
          is_closed: schedule.is_closed,
        };
      }),
      is_published: published,
    };

    const response = await updateRestaurantData(info);

    const files = data.images.filter((image) => image instanceof File);
    if (files.length > 0) {
      await uploadRestaurantImages(files.reverse());
    }

    if (data.logo instanceof File) {
      await uploadRestaurantLogo(data.logo);
    }

    return response;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
