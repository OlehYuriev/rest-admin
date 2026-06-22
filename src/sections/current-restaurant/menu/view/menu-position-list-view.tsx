import type { TParamsPositions } from 'src/api/positions';
import type { IMenuCategoryItem } from 'src/types/menu-category';
import type { IMenuPositionItem, IMenuPositionTableFilters } from 'src/types/menu-position';

import { useSearchParams } from 'react-router-dom';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Table from '@mui/material/Table';
import { LoadingButton } from '@mui/lab';
import TableBody from '@mui/material/TableBody';
import { Box, Tab, Tabs, Tooltip, IconButton, LinearProgress } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';
import useScrollRestoration from 'src/hooks/useScrollRestoration';
import { useSyncSearchParams } from 'src/hooks/use-sync-search-params';
import { useTablePaginationParams } from 'src/hooks/use-table-pagination-params';
import { useRestoreScrollFromStorage } from 'src/hooks/use-restore-scroll-from-storage';

import { $api } from 'src/utils/axios';

import { varAlpha } from 'src/theme/styles';
import { fetchCategories } from 'src/api/category';
import { fetchPositions } from 'src/api/positions';
import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { usePopover } from 'src/components/custom-popover';
import { TableCard } from 'src/components/table/table-card';
import { LoadingScreen } from 'src/components/loading-screen';
import { ScrollbarWithTransform } from 'src/components/scrollbar';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import {
  useTable,
  TableNoData,
  getComparator,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import { HEAD_POSItION, STATUS_OPTIONS } from '../position/constants';
import { MenuQuickEditModal } from '../position/menu-quickEdit-modal';
import { MenuPositionTableRow } from '../position/menu-position-table-row';
import { ColumnVisibilityPopover } from '../position/column-visibility-popover';
import { MenuPositionTableToolbar } from '../position/menu-position-table-toolbar';

import type { IHeadPosition } from '../position/type';

export function MenuPositionListView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const quickEdit = useBoolean();
  const quickCategory = useBoolean();
  const popover = usePopover();
  const quicFOPTOV = useBoolean();
  const [tableData, setTableData] = useState<IMenuPositionItem[]>([]);

  const [categories, setCategories] = useState<IMenuCategoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(false);
  const { rowsPerPage, page } = useTablePaginationParams();
  const columnsParam = searchParams.get('columns');

  const ids = columnsParam ? columnsParam.split(',') : [];

  const initialColumns = HEAD_POSItION.map((col) => ({
    ...col,
    visible: ids.includes(col.id) || false || (columnsParam === null && col.visible),
  }));
  const [visibleHead, setVisibleHead] = useState<IHeadPosition[]>(initialColumns);

  useRestoreScrollFromStorage(loading);

  const table = useTable({
    defaultRowsPerPage: rowsPerPage,
    defaultCurrentPage: page,
  });

  const filters = useSetState<IMenuPositionTableFilters>({
    name: searchParams.get('name') || '',
    category: searchParams.get('category') ? searchParams.get('category')!.split(',') : [],
    status: searchParams.get('status') || 'all',
  });

  // ----------------------------------------------------------------------

  const params: TParamsPositions = useMemo(() => {
    const computedParams: TParamsPositions = {};

    if (filters.state.name.trim()) {
      computedParams.search = filters.state.name.trim();
    }

    if (filters.state.category.length > 0) {
      computedParams.category_ids = filters.state.category.join(',');
    }

    return computedParams;
  }, [filters.state.category, filters.state.name]);

  // ----------------------------------------------------------------------

  const paramsUrl = useMemo(() => {
    const visibleColumns = visibleHead
      .filter((col) => col.visible)
      .map((col) => col.id)
      .join(',');

    return {
      page: (table.page + 1).toString(),
      rowsPerPage: table.rowsPerPage.toString(),
      ...(filters.state.name && { name: filters.state.name }),
      ...(filters.state.category.length > 0 && { category: filters.state.category.join(',') }),
      ...(filters.state.status !== 'all' && { status: filters.state.status }),
      columns: visibleColumns || 'empty',
    };
  }, [
    table.page,
    table.rowsPerPage,
    filters.state.name,
    filters.state.category,
    filters.state.status,
    visibleHead,
  ]);

  useSyncSearchParams(paramsUrl, setSearchParams);

  // ----------------------------------------------------------------------

  const fetchData = useCallback(async () => {
    setLoadingProgress(true);
    try {
      const [categoriesData, response] = await Promise.all([
        fetchCategories(),
        fetchPositions(params),
      ]);
      setCategories(categoriesData || []);

      setTableData(response || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setLoadingProgress(false);
    }
  }, [params]);

  const reSynchronizeDishes = useCallback(async () => {
    setLoadingProgress(true);
    try {
      const response = await $api.post('/admin/poster/dishes');
      console.log(response);
      await fetchData();
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingProgress(false);
    }
  }, [fetchData]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useScrollRestoration(loading);
  // ----------------------------------------------------------------------

  const dataFiltered = applyFilter({
    inputData: tableData,
    comparator: getComparator(table.order, table.orderBy),
    filters: filters.state,
  });

  const canReset =
    !!filters.state.name || filters.state.category.length > 0 || filters.state.status !== 'all';

  const notFound = (!dataFiltered.length && canReset) || !dataFiltered.length;

  const handleFilterStatus = useCallback(
    (event: React.SyntheticEvent, newValue: string) => {
      table.onResetPage();
      filters.setState({ status: newValue });
    },
    [filters, table]
  );

  return (
    <>
      {loading ? (
        <LoadingScreen />
      ) : (
        <DashboardContent>
          <CustomBreadcrumbs
            heading="Позиції"
            links={[{ name: 'Головна', href: paths.dashboard.root }, { name: 'Позиції' }]}
            action={
              <LoadingButton
                type="submit"
                variant="contained"
                sx={{ ml: 2 }}
                onClick={reSynchronizeDishes}
                disabled={loadingProgress}
              >
                Сінхронізувати страви
              </LoadingButton>
            }
          />
          <MenuQuickEditModal
            quicFOPTOV={quicFOPTOV}
            quickCategory={quickCategory}
            quickEdit={quickEdit}
            fetchData={fetchData}
            table={table}
            dataFiltered={dataFiltered}
            categories={categories}
          />

          <TableCard>
            <Tabs
              value={filters.state.status}
              onChange={handleFilterStatus}
              sx={{
                px: 2.5,
                boxShadow: (theme) =>
                  `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
              }}
            >
              {STATUS_OPTIONS.map((tab) => (
                <Tab
                  key={tab.value}
                  iconPosition="end"
                  value={tab.value}
                  label={tab.label}
                  icon={
                    <Label
                      variant={
                        ((tab.value === 'all' || tab.value === filters.state.status) && 'filled') ||
                        'soft'
                      }
                      color={
                        (tab.value === '1' && 'warning') ||
                        (tab.value === '0' && 'info') ||
                        'default'
                      }
                    >
                      {['1', '0'].includes(tab.value)
                        ? tableData.filter((item) => String(item.hidden) === tab.value).length
                        : tableData.length}
                    </Label>
                  }
                />
              ))}
            </Tabs>
            <MenuPositionTableToolbar
              categories={categories}
              filters={filters}
              onResetPage={table.onResetPage}
              options={{ category: categories }}
              totalResults={dataFiltered.length}
            />
            <IconButton
              color={popover.open ? 'inherit' : 'default'}
              onClick={popover.onOpen}
              sx={{
                borderRadius: 1,
                display: 'flex',
                alignItems: 'center',
                columnGap: 1,
                ml: 3,
                mb: 2,
              }}
            >
              <Iconify icon="mdi:table-column-plus-after" /> Стовпці
            </IconButton>
            {loadingProgress && <LinearProgress color="inherit" />}
            <Box sx={{ position: 'relative' }}>
              <TableSelectedAction
                dense={table.dense}
                numSelected={table.selected.length}
                rowCount={dataFiltered.length}
                onSelectAllRows={(checked) =>
                  table.onSelectAllRows(
                    checked,
                    dataFiltered.map((row) => row.id)
                  )
                }
                action={
                  <>
                    <Tooltip title="Змінити ФОП/ТОВ">
                      <IconButton color="primary" onClick={quicFOPTOV.onTrue}>
                        <Iconify icon="mdi:briefcase-edit" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Змінити cтатус">
                      <IconButton color="primary" onClick={quickEdit.onTrue}>
                        <Iconify icon="mdi:visibility" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Змінити категорію">
                      <IconButton color="primary" onClick={quickCategory.onTrue}>
                        <Iconify icon="mdi:cached" />
                      </IconButton>
                    </Tooltip>
                  </>
                }
              />

              <ScrollbarWithTransform dense={table.dense}>
                <Table size={table.dense ? 'small' : 'medium'}>
                  <TableHeadCustom
                    order={table.order}
                    orderBy={table.orderBy}
                    headLabel={visibleHead.filter(
                      (column) => column.visible || column.alwaysVisible
                    )}
                    rowCount={dataFiltered.length}
                    numSelected={table.selected.length}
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
                        <MenuPositionTableRow
                          tableData={tableData}
                          setTableData={setTableData}
                          key={row.id}
                          row={row}
                          selected={table.selected.includes(row.id)}
                          onSelectRow={() => table.onSelectRow(row.id)}
                          /*  onDeleteRow={() => handleDeleteRow(row.id)} */
                          categories={categories}
                          visibleHead={visibleHead}
                        />
                      ))}

                    <TableNoData notFound={notFound} />
                  </TableBody>
                </Table>
              </ScrollbarWithTransform>
            </Box>

            <TablePaginationCustom
              page={table.page}
              count={dataFiltered.length}
              rowsPerPage={table.rowsPerPage}
              dense={table.dense}
              onPageChange={table.onChangePage}
              onChangeDense={table.onChangeDense}
              onRowsPerPageChange={table.onChangeRowsPerPage}
            />
          </TableCard>

          <ColumnVisibilityPopover
            popover={popover}
            visibleHead={visibleHead}
            setVisibleHead={setVisibleHead}
          />
        </DashboardContent>
      )}
    </>
  );
}

type ApplyFilterProps = {
  inputData: IMenuPositionItem[];
  filters: IMenuPositionTableFilters;
  comparator: (a: any, b: any) => number;
};

function applyFilter({ inputData, comparator, filters }: ApplyFilterProps) {
  const { status } = filters;

  const stabilizedThis = inputData.map((el, index) => [el, index] as const);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  inputData = stabilizedThis.map((el) => el[0]);

  if (status !== 'all') {
    inputData = inputData.filter((item) => String(item.hidden) === status);
  }

  return inputData;
}
