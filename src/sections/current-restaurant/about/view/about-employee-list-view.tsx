import type {
  IEmployeeItem,
  TStatusEmployee,
  IEmployeeTableFilters,
  TFetchEmployeesParams,
} from 'src/types/employee';

import { useSearchParams } from 'react-router-dom';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import { Box, Tab, Card, Tabs } from '@mui/material';

import { useSetState } from 'src/hooks/use-set-state';
import useScrollRestoration from 'src/hooks/useScrollRestoration';
import { useSyncSearchParams } from 'src/hooks/use-sync-search-params';
import { useTablePaginationParams } from 'src/hooks/use-table-pagination-params';

import { varAlpha } from 'src/theme/styles';
import { fetchEmployees } from 'src/api/employees';

import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { LoadingScreen } from 'src/components/loading-screen';
import {
  useTable,
  TableNoData,
  applyFilter,
  getComparator,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

import { EmployeeTableRow } from '../employee/employee-table-row';
import { EmployeeTableToolbar } from '../employee/employee-table-toolbar';
import {
  EMPLOYEE_STATUS,
  employeeHeadCells,
  STATUS_OPTIONS_EMPLOYEE,
} from '../employee/constants/constants';

export function AboutEmployeeListView() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [tableData, setTableData] = useState<IEmployeeItem[]>([]);

  const { rowsPerPage, page } = useTablePaginationParams();

  const table = useTable({
    defaultRowsPerPage: rowsPerPage,
    defaultCurrentPage: page,
  });

  const allowedStatuses: TStatusEmployee[] = [
    EMPLOYEE_STATUS.Active,
    EMPLOYEE_STATUS.Blocked,
    EMPLOYEE_STATUS.DeletedInPoster,
    EMPLOYEE_STATUS.All,
  ];

  const filters = useSetState<IEmployeeTableFilters>({
    name: searchParams.get('name') || '',
    position: searchParams.get('position') || '',
    status: allowedStatuses.includes(searchParams.get('status') as TStatusEmployee)
      ? (searchParams.get('status') as TStatusEmployee)
      : EMPLOYEE_STATUS.All,
  });

  const [totalPage, setTotalPage] = useState(1);
  const [counters, setCounters] = useState({
    totalDeleted: 0,
    totalActive: 0,
  });

  const [loading, setLoading] = useState(true);

  const dataFiltered = applyFilter<IEmployeeItem>({
    inputData: tableData,
    comparator: getComparator(table.order, table.orderBy),
  });

  // ----------------------------------------------------------------------

  /*   const dataInPage = rowInPage(dataFiltered, table.page, table.rowsPerPage); */
  const canReset = !!filters.state.name || !!filters.state.position;

  const params: TFetchEmployeesParams = useMemo(() => {
    const computedParams: TFetchEmployeesParams = {
      offset: (table.page * table.rowsPerPage).toString(),
      limit: table.rowsPerPage.toString(),
    };

    if (filters.state.name.trim()) {
      computedParams.name = filters.state.name.trim();
    }
    if (filters.state.position.trim()) {
      computedParams.position = filters.state.position.trim();
    }
    if (filters.state.status !== EMPLOYEE_STATUS.All) {
      computedParams.status = filters.state.status;
    }
    return computedParams;
  }, [
    filters.state.name,
    filters.state.position,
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
      ...(filters.state.position && { position: filters.state.position }),

      ...(filters.state.status !== EMPLOYEE_STATUS.All && { status: filters.state.status }),
    }),
    [
      table.page,
      table.rowsPerPage,
      filters.state.name,
      filters.state.position,
      filters.state.status,
    ]
  );

  useSyncSearchParams(paramsUrl, setSearchParams);

  // ----------------------------------------------------------------------

  const fetchData = useCallback(async () => {
    try {
      const response = await fetchEmployees(params);
      setTableData(response.data || []);
      setTotalPage(response.total);
      setCounters((prev) => ({
        ...prev,
        totalDeleted: response.totalDeleted,
        totalActive: response.totalActive,
      }));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useScrollRestoration(loading);

  // ----------------------------------------------------------------------

  const notFound = (!dataFiltered.length && canReset) || !dataFiltered.length;

  const handleFilterStatus = useCallback(
    (event: React.SyntheticEvent, newValue: TStatusEmployee) => {
      table.onResetPage();
      filters.setState({ status: newValue });
    },
    [filters, table]
  );
  return (
    <Card>
      <EmployeeTableToolbar
        filters={filters}
        onResetPage={table.onResetPage}
        totalResults={dataFiltered.length}
      />

      <Tabs
        value={filters.state.status}
        onChange={handleFilterStatus}
        sx={{
          px: 2.5,
          mb: 3,
          boxShadow: (theme) =>
            `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
        }}
      >
        {STATUS_OPTIONS_EMPLOYEE.map((tab) => (
          <Tab
            key={tab.value}
            iconPosition="end"
            value={tab.value}
            label={tab.label}
            icon={
              <Label
                variant={
                  ((tab.value === EMPLOYEE_STATUS.All || tab.value === filters.state.status) &&
                    'filled') ||
                  'soft'
                }
                color={
                  (tab.value === EMPLOYEE_STATUS.All && 'success') ||
                  (tab.value === EMPLOYEE_STATUS.DeletedInPoster && 'error') ||
                  'default'
                }
              >
                {tab.value === EMPLOYEE_STATUS.DeletedInPoster
                  ? counters.totalDeleted
                  : counters.totalActive}
              </Label>
            }
          />
        ))}
      </Tabs>

      <Box sx={{ position: 'relative' }}>
        <Scrollbar>
          {loading ? (
            <LoadingScreen />
          ) : (
            <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 1160 }}>
              <TableHeadCustom
                order={table.order}
                orderBy={table.orderBy}
                headLabel={employeeHeadCells}
                rowCount={dataFiltered.length}
                numSelected={table.selected.length}
                onSort={table.onSort}
                checkboxProps={false}
              />

              <TableBody>
                {dataFiltered.map((row) => (
                  <EmployeeTableRow
                    key={row.id}
                    row={row}
                    selected={table.selected.includes(row.id)}
                    tableData={tableData}
                    setTableData={setTableData}
                    fetchData={fetchData}
                  />
                ))}

                <TableNoData notFound={notFound} />
              </TableBody>
            </Table>
          )}
        </Scrollbar>
      </Box>

      <TablePaginationCustom
        page={table.page}
        count={totalPage}
        rowsPerPage={table.rowsPerPage}
        onRowsPerPageChange={table.onChangeRowsPerPage}
        dense={table.dense}
        onPageChange={table.onChangePage}
        onChangeDense={table.onChangeDense}
      />
    </Card>
  );
}
