import type { ITable } from 'src/types/zone';

import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

import type { ZoneQuickEditSchemaType, TableQuickEditSchemaType } from './schema';

export const formatTableData = (table: ITable, data?: TableQuickEditSchemaType) => ({
  id: table.id,
  position_x: Math.round(table.position_x),
  position_y: Math.round(table.position_y),
  width: Math.round(table.width),
  height: Math.round(table.height),
  length: table.length,
  translations: data
    ? {
        ...data.translations,
        en: {
          name: !data?.translations?.en?.name
            ? data?.translations?.ua?.name
            : data?.translations?.en?.name,
        },
      }
    : table.translations,
  seats: data?.max_seats
    ? Number(data.max_seats) + Number(data.min_seats)
    : Number(table.max_seats) + Number(table.min_seats),

  max_seats: data?.max_seats ? Number(data.max_seats) : Number(table.max_seats),
  min_seats: data ? data.min_seats : table.min_seats,
  shape: data ? data.shape : table.shape,
  hidden: data ? (data?.hidden ? 1 : (0 as 0 | 1)) : table?.hidden ? 1 : (0 as 0 | 1),
});

// ----------------------------------------------------------------------

export function zoneValues(zone: ZoneQuickEditSchemaType) {
  return {
    translations: TRANSLATION_LANGUAGES.reduce(
      (acc, lang) => {
        const translation = zone?.translations[lang.code];
        acc[lang.code] = {
          name: translation?.name.trim() || '',
        };
        return acc;
      },
      {} as Record<string, { name: string }>
    ),

    width: Number(zone?.width) || 1,
    length: Number(zone?.length) || 1,
    sort_order: zone?.sort_order ? String(zone?.sort_order) : '0',
    is_hidden: zone?.is_hidden || false,
  };
}

// ----------------------------------------------------------------------

export function tableValues(table: TableQuickEditSchemaType) {
  return {
    translations: TRANSLATION_LANGUAGES.reduce(
      (acc, lang) => {
        const translation = table?.translations[lang.code];
        acc[lang.code] = {
          name: translation?.name.trim() || '',
        };
        return acc;
      },
      {} as Record<string, { name: string }>
    ),
    images: table?.images.map((img) => img) || [],
    max_seats: table?.max_seats ? String(table?.max_seats) : '0',
    min_seats: table?.min_seats || 1,
    shape: table?.shape || 'circle',
    hidden: !!table?.hidden,
  };
}
