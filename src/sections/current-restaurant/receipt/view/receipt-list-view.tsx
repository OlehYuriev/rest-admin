import type { TReceipt, TParamsReceipts, IReceiptTableFilters } from 'src/types/receipt';

import dayjs from 'dayjs';
import { useMemo, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';

import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import { LinearProgress, TableContainer } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useSetState } from 'src/hooks/use-set-state';
import useScrollRestoration from 'src/hooks/useScrollRestoration';
import { useSyncSearchParams } from 'src/hooks/use-sync-search-params';
import { useTablePaginationParams } from 'src/hooks/use-table-pagination-params';

import { fDate, fIsAfter } from 'src/utils/format-time';

import { varAlpha } from 'src/theme/styles';
import { fetchReceipts } from 'src/api/receipts';
import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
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

import { ReceiptTableRow } from '../receipt-table-row';
import { ReceiptTableToolbar } from '../receipt-table-toolbar';
import { TransactionStatus } from '../constants/receipt-status.enum';
import { TABLE_HEAD_RECEIPT, STATUS_OPTIONS_RECEIPT } from '../constants/constants';

export function ReceiptListView() {
  const [searchParams, setSearchParams] = useSearchParams();

  const { rowsPerPage, page } = useTablePaginationParams();

  const table = useTable({
    defaultOrderBy: 'startDate',
    defaultRowsPerPage: rowsPerPage,
    defaultCurrentPage: page,
  });

  const filters = useSetState<IReceiptTableFilters>({
    search: searchParams.get('search') || '',
    status: searchParams.get('status') || 'all',
    startDate: searchParams.get('startDate')
      ? dayjs(searchParams.get('startDate'), 'DD.MM.YYYY')
      : null,
    endDate: searchParams.get('endDate') ? dayjs(searchParams.get('endDate'), 'DD.MM.YYYY') : null,
  });

  // ----------------------------------------------------------------------

  const params: TParamsReceipts = useMemo(() => {
    const { search, startDate, endDate, status } = filters.state;

    return {
      limit: table.rowsPerPage.toString(),
      offset: (table.page * table.rowsPerPage).toString(),
      ...(search.trim() && { search: search.trim() }),
      ...(startDate && { date_from: fDate(startDate, 'YYYY-MM-DD') }),
      ...(endDate && { date_to: fDate(endDate, 'YYYY-MM-DD') }),
      ...(status !== 'all' && { receiptStatus: status }),
    };
  }, [filters.state, table.page, table.rowsPerPage]);

  // ----------------------------------------------------------------------

  const paramsUrl = useMemo(
    () => ({
      page: (table.page + 1).toString(),
      rowsPerPage: table.rowsPerPage.toString(),
      ...(filters.state.search && { search: filters.state.search }),
      ...(filters.state.status !== 'all' && { status: filters.state.status }),
      ...(filters.state.startDate && { startDate: filters.state.startDate.format('DD.MM.YYYY') }),
      ...(filters.state.endDate && { endDate: filters.state.endDate.format('DD.MM.YYYY') }),
    }),
    [
      table.page,
      table.rowsPerPage,
      filters.state.search,
      filters.state.status,
      filters.state.startDate,
      filters.state.endDate,
    ]
  );

  useSyncSearchParams(paramsUrl, setSearchParams);

  // ----------------------------------------------------------------------

  // ----------------------------------------------------------------------
  const {
    data,
    isFetching: loadingReceipt,
    isLoading: loading,
  } = useQuery({
    queryKey: ['receipt', params],
    queryFn: () => fetchReceipts(params),
    staleTime: 300000,
    placeholderData: (previousData) => previousData,
    retry: 1,
  });

  const tableData = data?.receipts ?? [];

  const counts = {
    all: data?.allCount ?? 0,
    success: data?.successCount ?? 0,
    processing: data?.processingCount ?? 0,
    canceled: data?.cancelCount ?? 0,
    open: data?.openCount ?? 0,
  };
  const total =
    filters.state.status === TransactionStatus.processing
      ? counts.processing
      : filters.state.status === TransactionStatus.success
        ? counts.success
        : filters.state.status === TransactionStatus.canceled
          ? counts.canceled
          : filters.state.status === TransactionStatus.open
            ? counts.open
            : counts.all;

  useScrollRestoration(loading);

  // ----------------------------------------------------------------------

  const dateError = fIsAfter(filters.state.startDate, filters.state.endDate);

  const dataFiltered = applyFilter<TReceipt>({
    inputData: tableData,
    comparator: getComparator(table.order, table.orderBy),
  });

  const canReset =
    !!filters.state.search ||
    filters.state.status !== 'all' ||
    (!!filters.state.startDate && !!filters.state.endDate);

  const notFound = (!dataFiltered.length && canReset) || !dataFiltered.length;

  const handleViewRow = useCallback((id: string) => {
    /*       router.push(paths.dashboard.superAdmin.user.edit(id)); */
  }, []);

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
            heading="Список чеків"
            links={[{ name: 'Головна', href: paths.dashboard.root }, { name: 'Список чеків' }]}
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
              {STATUS_OPTIONS_RECEIPT.map((tab) => (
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
                        (tab.value === TransactionStatus.success && 'success') ||
                        (tab.value === TransactionStatus.processing && 'warning') ||
                        (tab.value === TransactionStatus.canceled && 'error') ||
                        (tab.value === TransactionStatus.open && 'info') ||
                        'default'
                      }
                    >
                      {tab.value === TransactionStatus.success
                        ? counts.success
                        : tab.value === TransactionStatus.processing
                          ? counts.processing
                          : tab.value === TransactionStatus.canceled
                            ? counts.canceled
                            : tab.value === TransactionStatus.open
                              ? counts.open
                              : counts.all}
                    </Label>
                  }
                />
              ))}
            </Tabs>

            <ReceiptTableToolbar
              filters={filters}
              onResetPage={table.onResetPage}
              dateError={dateError}
              totalResults={dataFiltered.length}
              tableData={tableData}
            />
            {loadingReceipt && <LinearProgress color="inherit" />}

            <Box sx={{ position: 'relative' }}>
              <Scrollbar>
                <TableContainer sx={{ maxHeight: '80vh' }}>
                  <Table size={table.dense ? 'small' : 'medium'} stickyHeader>
                    <TableHeadCustom
                      order={table.order}
                      orderBy={table.orderBy}
                      headLabel={TABLE_HEAD_RECEIPT}
                      rowCount={dataFiltered.length}
                      numSelected={table.selected.length}
                      onSort={table.onSort}
                      checkboxProps={false}
                    />

                    <TableBody>
                      {dataFiltered.map((row) => (
                        <ReceiptTableRow
                          key={row.id}
                          row={row}
                          onViewRow={() => handleViewRow(row.id)}
                        />
                      ))}

                      <TableNoData notFound={notFound} />
                    </TableBody>
                  </Table>
                </TableContainer>
              </Scrollbar>
            </Box>

            <TablePaginationCustom
              page={table.page}
              count={total}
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
