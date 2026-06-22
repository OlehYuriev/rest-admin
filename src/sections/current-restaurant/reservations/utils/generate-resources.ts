import type { IZone } from 'src/types/zone';

export function generateResources(zones: IZone[]) {
  const zoneTable = zones.flatMap((zone) =>
    (zone.tables || []).map((table) => ({
      id: table?.id || '',
      zoneId: zone?.id || '',
      zone: zone?.translations?.ua?.name || '',
      table: `${table.translations.ua.name} (${table.min_seats || 1} - ${table.min_seats + table.max_seats || 1}) `,
    }))
  );
  return zoneTable;
}
