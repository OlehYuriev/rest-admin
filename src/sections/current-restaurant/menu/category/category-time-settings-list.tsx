import type { TSchedule } from 'src/types/schedule';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import { Box, Button, CardHeader } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useTablePaginationParams } from 'src/hooks/use-table-pagination-params';

import { endpoints } from 'src/utils/endpoints';

import { useFetchData } from 'src/api/hooks/useFetchData';

import { Scrollbar } from 'src/components/scrollbar';
import { TableCard } from 'src/components/table/table-card';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

import { HEAD_CATEGORY_TIME_SETTINGS } from './constants';
import { CategoryTimeModalForm } from './category-time-modal-form';
import { CategoryTimeSettingsRow } from './category-time-settings-table-row';

type Props = {
  categoryId: string;
};

export function CategoryTimeSettingsList({ categoryId }: Props) {
  const quickEdit = useBoolean();
  const { data: tableData, fetchData } = useFetchData<TSchedule[]>(
    endpoints.admin.schedule.category(categoryId)
  );

  const { rowsPerPage, page } = useTablePaginationParams();

  const table = useTable({
    defaultRowsPerPage: rowsPerPage,
    defaultCurrentPage: page,
  });

  // ----------------------------------------------------------------------

  const notFound = !tableData?.length;

  return (
    <>
      <CategoryTimeModalForm
        open={quickEdit.value}
        onClose={quickEdit.onFalse}
        categoryId={categoryId}
        fetchData={fetchData}
        totalItems={tableData?.length ?? 0}
      />
      <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={1}>
        <CardHeader title="Часові налаштування категорії(розклад):" sx={{ p: 0 }} />

        <Button variant="contained" color="primary" onClick={quickEdit.onTrue}>
          Додати розклад
        </Button>
      </Box>

      <TableCard>
        <Box sx={{ position: 'relative' }}>
          <Scrollbar>
            <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 800 }}>
              <TableHeadCustom headLabel={HEAD_CATEGORY_TIME_SETTINGS} checkboxProps={false} />

              <TableBody>
                {tableData
                  ?.slice(
                    table.page * table.rowsPerPage,
                    table.page * table.rowsPerPage + table.rowsPerPage
                  )
                  .map((row, index) => (
                    <CategoryTimeSettingsRow
                      key={row.id}
                      row={row}
                      index={index}
                      fetchData={fetchData}
                      totalItems={tableData.length}
                    />
                  ))}

                <TableNoData notFound={notFound} />
              </TableBody>
            </Table>
          </Scrollbar>
        </Box>

        <TablePaginationCustom
          page={table.page}
          count={tableData?.length ?? 0}
          rowsPerPage={table.rowsPerPage}
          dense={table.dense}
          onPageChange={table.onChangePage}
          onChangeDense={table.onChangeDense}
          onRowsPerPageChange={table.onChangeRowsPerPage}
        />
      </TableCard>
    </>
  );
}
