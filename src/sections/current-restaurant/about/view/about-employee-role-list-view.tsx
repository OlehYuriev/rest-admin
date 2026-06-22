import type { IEmployeeRole } from 'src/types/employee';

import { useSearchParams } from 'react-router-dom';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Table from '@mui/material/Table';
import { Box, Card } from '@mui/material';
import TableBody from '@mui/material/TableBody';

import { paths } from 'src/routes/paths';

import useScrollRestoration from 'src/hooks/useScrollRestoration';
import { useSyncSearchParams } from 'src/hooks/use-sync-search-params';
import { useTablePaginationParams } from 'src/hooks/use-table-pagination-params';
import { useRestoreScrollFromStorage } from 'src/hooks/use-restore-scroll-from-storage';

import { fetchEmployeesRole } from 'src/api/employees';
import { DashboardContent } from 'src/layouts/dashboard';

import { Scrollbar } from 'src/components/scrollbar';
import { LoadingScreen } from 'src/components/loading-screen';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import {
  useTable,
  emptyRows,
  TableNoData,
  applyFilter,
  getComparator,
  TableEmptyRows,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

import { employeeRoleHeadCells } from '../employee/constants/constants';
import { EmployeeRoleTableRow } from '../employee/employee-role-table-row';

export function AboutEmployeeRoleListView() {
  const [searchParams, setSearchParams] = useSearchParams();

  const { rowsPerPage, page } = useTablePaginationParams();

  const table = useTable({
    defaultRowsPerPage: rowsPerPage,
    defaultCurrentPage: page,
  });
  const [tableData, setTableData] = useState<IEmployeeRole[]>([]);
  const [loading, setLoading] = useState(true);

  useRestoreScrollFromStorage(loading);

  const dataFiltered = applyFilter<IEmployeeRole>({
    inputData: tableData,
    comparator: getComparator(table.order, table.orderBy),
  });

  const notFound = !dataFiltered.length;

  // ----------------------------------------------------------------------

  const paramsUrl = useMemo(
    () => ({
      page: (table.page + 1).toString(),
      rowsPerPage: table.rowsPerPage.toString(),
    }),
    [table.page, table.rowsPerPage]
  );

  useSyncSearchParams(paramsUrl, setSearchParams);

  // ----------------------------------------------------------------------

  const fetchData = useCallback(async () => {
    try {
      const response = await fetchEmployeesRole();
      const result = Object.entries(response).map(([role, details]) => {
        const detailsTyped = details as Partial<IEmployeeRole>;
        return {
          role,
          /*      card: detailsTyped?.card || '-', */
          count: detailsTyped.count || 0,
          position_status: detailsTyped.position_status || 'active',
        };
      });
      setTableData(result as IEmployeeRole[]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useScrollRestoration(loading);

  return (
    <>
      {loading ? (
        <LoadingScreen />
      ) : (
        <DashboardContent>
          <CustomBreadcrumbs
            heading="Посади закладу"
            links={[
              { name: 'Головна', href: paths.dashboard.root },
              { name: 'Про заклад', href: paths.dashboard.about.root },
              { name: 'Посади закладу' },
            ]}
          />
          <Card>
            <Box sx={{ position: 'relative' }}>
              <Scrollbar>
                <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 960 }}>
                  <TableHeadCustom
                    order={table.order}
                    orderBy={table.orderBy}
                    headLabel={employeeRoleHeadCells}
                    rowCount={dataFiltered.length}
                    onSort={table.onSort}
                    checkboxProps={false}
                  />

                  <TableBody>
                    {dataFiltered
                      .slice(
                        table.page * table.rowsPerPage,
                        table.page * table.rowsPerPage + table.rowsPerPage
                      )
                      .map((row) => (
                        <EmployeeRoleTableRow
                          key={row.role}
                          row={row}
                          tableData={tableData}
                          setTableData={setTableData}
                        />
                      ))}

                    <TableEmptyRows
                      height={table.dense ? 56 : 56 + 20}
                      emptyRows={emptyRows(table.page, table.rowsPerPage, dataFiltered.length)}
                    />

                    <TableNoData notFound={notFound} />
                  </TableBody>
                </Table>
              </Scrollbar>
            </Box>

            <TablePaginationCustom
              page={table.page}
              count={dataFiltered.length}
              rowsPerPage={table.rowsPerPage}
              onRowsPerPageChange={table.onChangeRowsPerPage}
              dense={table.dense}
              onPageChange={table.onChangePage}
              onChangeDense={table.onChangeDense}
            />
          </Card>
        </DashboardContent>
      )}
    </>
  );
}
