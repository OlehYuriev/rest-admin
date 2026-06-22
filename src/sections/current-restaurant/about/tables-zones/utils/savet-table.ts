import type { ITable } from 'src/types/zone';

import { updateTable } from 'src/api/table-zone';

import { formatTableData } from './utils';

import type { TableQuickEditSchemaType } from './schema';

export async function saveTable(updatedTable: ITable, data?: TableQuickEditSchemaType) {
  const zoneTableData = formatTableData(updatedTable, data);
  const requestTables = { tables: [zoneTableData] };
  await updateTable(requestTables);
}
