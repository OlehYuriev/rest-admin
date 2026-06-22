import type { TPrepackItem, TParamsPrepck, IMenuPrepckTableFilters } from 'src/types/prepack';

import { useSearchParams } from 'react-router-dom';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import { Box, Card, Button } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';
import { useSyncSearchParams } from 'src/hooks/use-sync-search-params';
import { useTablePaginationParams } from 'src/hooks/use-table-pagination-params';
import { useRestoreScrollFromStorage } from 'src/hooks/use-restore-scroll-from-storage';

import { handleError } from 'src/utils/errorHandler';

import { DashboardContent } from 'src/layouts/dashboard';
import { deletePrepack, fetchPrepackList } from 'src/api/prepack';

import { toast } from 'src/components/snackbar';
import { Scrollbar } from 'src/components/scrollbar';
import { LoadingScreen } from 'src/components/loading-screen';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import {
  useTable,
  rowInPage,
  TableNoData,
  applyFilter,
  getComparator,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

import { HEAD_PREPACK } from '../prepack/utils/utils';
import { MenuPrepackTableRow } from '../prepack/menu-prepack-table-row';
import { MenuPrepackTableToolbar } from '../prepack/menu-prepack-table-toolbar';

export function MenuPrepackListView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const router = useRouter();
  const quickEdit = useBoolean();
  const [tableData, setTableData] = useState<TPrepackItem[]>([]);

  const { rowsPerPage, page } = useTablePaginationParams();

  const table = useTable({
    defaultRowsPerPage: rowsPerPage,
    defaultCurrentPage: page,
  });
  const filters = useSetState<IMenuPrepckTableFilters>({
    name: searchParams.get('name') || '',
  });
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useRestoreScrollFromStorage(loading);
  // ----------------------------------------------------------------------

  const params: TParamsPrepck = useMemo(() => {
    const computedParams: TParamsPrepck = {
      offset: (table.page * table.rowsPerPage).toString(),
      limit: table.rowsPerPage.toString(),
    };

    if (filters.state.name.trim()) {
      computedParams.search = filters.state.name.trim();
    }

    return computedParams;
  }, [filters.state.name, table.page, table.rowsPerPage]);

  // ----------------------------------------------------------------------

  const paramsUrl = useMemo(
    () => ({
      page: (table.page + 1).toString(),
      rowsPerPage: table.rowsPerPage.toString(),
      ...(filters.state.name && { name: filters.state.name }),
    }),
    [table.page, table.rowsPerPage, filters.state.name]
  );

  useSyncSearchParams(paramsUrl, setSearchParams);

  // ----------------------------------------------------------------------

  const fetchData = useCallback(async () => {
    try {
      const response = await fetchPrepackList(params);
      setTableData(response.data || []);
      setTotalPage(response.total);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ----------------------------------------------------------------------

  const dataFiltered = applyFilter<TPrepackItem>({
    inputData: tableData,
    comparator: getComparator(table.order, table.orderBy),
  });

  const canReset = !!filters.state.name;
  const dataInPage = rowInPage(dataFiltered, table.page, table.rowsPerPage);
  const notFound = (!dataFiltered.length && canReset) || !dataFiltered.length;

  const handleDeleteRow = useCallback(
    async (id: string) => {
      try {
        const deleteRow = tableData.filter((row) => row.id !== id);
        await deletePrepack(id);
        toast.success(`Категорія  успішно видалена`);

        setTableData(deleteRow);

        table.onUpdatePageDeleteRow(dataInPage.length);
      } catch (error) {
        console.log(error);
        handleError(error);
      }
    },
    [tableData, table, dataInPage.length]
  );

  return (
    <>
      {loading ? (
        <LoadingScreen />
      ) : (
        <DashboardContent>
          <CustomBreadcrumbs
            heading="Напівфабрикати"
            links={[{ name: 'Головна', href: paths.dashboard.root }, { name: 'Напівфабрикати' }]}
            action={
              <Button
                variant="contained"
                sx={{ ml: 2 }}
                onClick={() => router.push(paths.dashboard.menu.prepackNew)}
              >
                Створити напівфабрикат
              </Button>
            }
          />

          <Card>
            <MenuPrepackTableToolbar
              filters={filters}
              onResetPage={table.onResetPage}
              totalResults={dataFiltered.length}
            />

            <Box sx={{ position: 'relative' }}>
              <Scrollbar>
                <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 960 }}>
                  <TableHeadCustom
                    order={table.order}
                    orderBy={table.orderBy}
                    headLabel={HEAD_PREPACK}
                    rowCount={dataFiltered.length}
                    numSelected={table.selected.length}
                    checkboxProps={false}
                    onSort={table.onSort}
                    onSelectAllRows={(checked) =>
                      table.onSelectAllRows(
                        checked,
                        dataFiltered.map((row) => row.id)
                      )
                    }
                  />

                  <TableBody>
                    {dataFiltered
                      .slice(
                        table.page * table.rowsPerPage,
                        table.page * table.rowsPerPage + table.rowsPerPage
                      )
                      .map((row) => (
                        <MenuPrepackTableRow
                          key={row.id}
                          row={row}
                          selected={table.selected.includes(row.id)}
                          onDeleteRow={() => handleDeleteRow(row.id)}
                        />
                      ))}

                    <TableNoData notFound={notFound} />
                  </TableBody>
                </Table>
              </Scrollbar>
            </Box>

            <TablePaginationCustom
              page={table.page}
              count={totalPage}
              rowsPerPage={table.rowsPerPage}
              dense={table.dense}
              onPageChange={table.onChangePage}
              onChangeDense={table.onChangeDense}
              onRowsPerPageChange={table.onChangeRowsPerPage}
            />
          </Card>
        </DashboardContent>
      )}
    </>
  );
}
