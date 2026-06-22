import type { TVisitorsItem, IVisitorsTableFilters } from 'src/types/visitors';

import { useSearchParams } from 'react-router-dom';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useSetState } from 'src/hooks/use-set-state';
import useScrollRestoration from 'src/hooks/useScrollRestoration';
import { useSyncSearchParams } from 'src/hooks/use-sync-search-params';
import { useTablePaginationParams } from 'src/hooks/use-table-pagination-params';

import { varAlpha } from 'src/theme/styles';
import { DashboardContent } from 'src/layouts/dashboard';
import { fetchVisitors, type TParamsVisitors } from 'src/api/visitors';

import { Scrollbar } from 'src/components/scrollbar';
import { LoadingScreen } from 'src/components/loading-screen';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import {
  useTable,
  TableNoData,
  applyFilter,
  getComparator,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

import { VisitorsTableRow } from '../visitors-table-row';
import { VisitorsTableToolbar } from '../visitors-table-toolbar';

// ----------------------------------------------------------------------
const usersHeadCells = [
  {
    id: 'name',
    label: 'ПІБ',
  },
  {
    id: 'phone',
    label: 'Телефон',
  },
  {
    id: 'receipts_count',
    label: 'Усього чеків',
  },

  /*   {
    id: 'more',
    label: '',
  }, */
];

const TABS = [
  { value: 'all', label: 'Усі' },
  {
    value: 'active',
    label: 'Зараз в закладі',
  },
];

// ----------------------------------------------------------------------

export function VisitorsListView() {
  const router = useRouter();
  const [searchParams, setSearchParams] = useSearchParams();
  const [tableData, setTableData] = useState<TVisitorsItem[]>([]);

  const { rowsPerPage, page } = useTablePaginationParams();

  const table = useTable({
    defaultRowsPerPage: rowsPerPage,
    defaultCurrentPage: page,
  });

  const filters = useSetState<IVisitorsTableFilters>({
    name: searchParams.get('name') || '',
    phone: searchParams.get('phone') || '',
    status: searchParams.get('status') || 'all',
  });

  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const dataFiltered = applyFilter<TVisitorsItem>({
    inputData: tableData,
    comparator: getComparator(table.order, table.orderBy),
  });

  // ----------------------------------------------------------------------

  const params: TParamsVisitors = useMemo(() => {
    const computedParams: TParamsVisitors = {
      offset: (table.page * table.rowsPerPage).toString(),
      limit: table.rowsPerPage.toString(),
    };

    if (filters.state.name.trim()) {
      computedParams.name = filters.state.name.trim();
    }
    if (filters.state.phone.trim()) {
      computedParams.phone = filters.state.phone.trim();
    }
    if (filters.state.status !== 'all') {
      computedParams.is_in_restaurant = true;
    }

    return computedParams;
  }, [
    filters.state.name,
    filters.state.phone,
    filters.state.status,
    table.page,
    table.rowsPerPage,
  ]);

  // ----------------------------------------------------------------------

  const paramsUrl = useMemo(
    () => ({
      page: (table.page + 1).toString(),
      rowsPerPage: table.rowsPerPage.toString(),
      ...(filters.state.name && { name: filters.state.name }),
      ...(filters.state.phone && { phone: filters.state.phone }),
      ...(filters.state.status !== 'all' && { status: filters.state.status }),
    }),
    [table.page, table.rowsPerPage, filters.state.name, filters.state.phone, filters.state.status]
  );

  useSyncSearchParams(paramsUrl, setSearchParams);

  // ----------------------------------------------------------------------

  const fetchData = useCallback(async () => {
    try {
      const response = await fetchVisitors(params);
      setTableData(response.data || []);
      setTotalPage(response.total);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [params]);

  // ----------------------------------------------------------------------

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useScrollRestoration(loading);

  const canReset =
    !!filters.state.name || filters.state.phone.length > 0 || filters.state.status !== 'all';

  const notFound = (!dataFiltered.length && canReset) || !dataFiltered.length;

  const handleEditRow = useCallback(
    (id: string) => {
      router.push(paths.dashboard.visitors.details(id));
    },
    [router]
  );

  // ----------------------------------------------------------------------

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
        <DashboardContent maxWidth="xl">
          <CustomBreadcrumbs
            heading="Відвідувачі закладу"
            links={[
              { name: 'Головна', href: paths.dashboard.root },
              { name: 'Відвідувачі', href: paths.dashboard.visitors.root },
              { name: 'Список' },
            ]}
          />
          <Card>
            <Tabs
              value={filters.state.status}
              onChange={handleFilterStatus}
              sx={{
                px: 2.5,
                boxShadow: (theme) =>
                  `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
              }}
            >
              {TABS.map((tab) => (
                /*   const filteredUsers = tableData.filter((user) => {
                  if (tab.value === 'all') return true;
                  if (tab.value === 'active') return user.status === 'Активний';
                  if (tab.value === 'block') return user.status === 'Заблокований';
                  return false;
                }); */

                <Tab
                  key={tab.value}
                  iconPosition="end"
                  value={tab.value}
                  label={tab.label}
                  /*   icon={
                      <Label
                        variant={
                          ((tab.value === 'all' || tab.value === filters.state.status) &&
                            'filled') ||
                          'soft'
                        }
                        color={
                          (tab.value === 'active' && 'success') ||
                          (tab.value === 'block' && 'error') ||
                          'default'
                        }
                      >
                        {filteredUsers.length}
                      </Label>
                    } */
                />
              ))}
            </Tabs>

            <VisitorsTableToolbar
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
                    headLabel={usersHeadCells}
                    rowCount={dataFiltered.length}
                    numSelected={table.selected.length}
                    onSort={table.onSort}
                    checkboxProps={false}
                  />

                  <TableBody>
                    {dataFiltered.map((row) => (
                      <VisitorsTableRow
                        key={row.id}
                        row={row}
                        onEditRow={() => handleEditRow(row.id)}
                      />
                    ))}

                    <TableNoData notFound={notFound} />
                  </TableBody>
                </Table>
              </Scrollbar>
            </Box>

            <TablePaginationCustom
              count={totalPage}
              page={table.page}
              rowsPerPage={table.rowsPerPage}
              onPageChange={table.onChangePage}
              onRowsPerPageChange={table.onChangeRowsPerPage}
              dense={table.dense}
              onChangeDense={table.onChangeDense}
            />
          </Card>
        </DashboardContent>
      )}
    </>
  );
}
