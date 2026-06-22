import type { ICheckItem, ICheckTableFilters } from 'src/types/receipt';

import { useState, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import TableBody from '@mui/material/TableBody';

import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';

import { fIsAfter, fIsBetween } from 'src/utils/format-time';

import { useTranslate } from 'src/locales';
import { varAlpha } from 'src/theme/styles';
import { AllChecks } from 'src/data/allChecks';

import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { Scrollbar } from 'src/components/scrollbar';
import { showToast } from 'src/components/show-toast';
import { ConfirmDialog } from 'src/components/custom-dialog';
import {
  useTable,
  emptyRows,
  rowInPage,
  TableNoData,
  getComparator,
  TableEmptyRows,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

import { VisitorsChecksTableRow } from './visitors-checks-table-row';
import { TabsStatus, CheckStatus } from './constants/check-status.enum';
import { VisitorsChecksTableToolbar } from './visitors-checks-table-toolbar';
import { VisitorsChecksTableFiltersResult } from './visitors-checks-table-filters-result';

// ----------------------------------------------------------------------

const ORDER_STATUS_OPTIONS = [
  { value: 'open', label: TabsStatus.Open },
  { value: 'paid', label: TabsStatus.Paid },
  { value: 'cancelled', label: TabsStatus.Cancelled },
  { value: 'return', label: TabsStatus.Return },
];
const STATUS_OPTIONS = [{ value: 'all', label: 'Усі' }, ...ORDER_STATUS_OPTIONS];

const TABLE_HEAD = [
  { id: 'checkNumber', label: 'Замовлення', width: 88 },

  { id: 'createdAt', label: 'Дата сплати', width: 140 },
  {
    id: 'itemsLength',
    label: 'Позиції',
    width: 120,
    align: 'center',
  },
  { id: 'price', label: 'Сума', width: 140 },
  { id: 'status', label: 'Статус', width: 110 },
  { id: '', width: 88 },
];

// ----------------------------------------------------------------------

export function VisitorsChecksList() {
  const table = useTable({ defaultOrderBy: 'checkNumber' });

  useTranslate();

  const confirm = useBoolean();

  const [tableData, setTableData] = useState<ICheckItem[]>(AllChecks);

  const filters = useSetState<ICheckTableFilters>({
    name: '',
    status: 'all',
    startDate: null,
    endDate: null,
  });

  const dateError = fIsAfter(filters.state.startDate, filters.state.endDate);

  const dataFiltered = applyFilter({
    inputData: tableData,
    comparator: getComparator(table.order, table.orderBy),
    filters: filters.state,
    dateError,
  });

  const dataInPage = rowInPage(dataFiltered, table.page, table.rowsPerPage);

  const canReset =
    !!filters.state.name ||
    filters.state.status !== 'all' ||
    (!!filters.state.startDate && !!filters.state.endDate);

  const notFound = (!dataFiltered.length && canReset) || !dataFiltered.length;

  const handleDeleteRow = useCallback(
    (id: string) => {
      const rowToDelete = tableData.find((row) => row.id === id);
      const deleteRow = tableData.filter((row) => row.id !== id);

      setTableData(deleteRow);
      table.onUpdatePageDeleteRow(dataInPage.length);

      const undoDelete = (toastId: string | number | undefined) => {
        if (rowToDelete) {
          setTableData((prevData) => [rowToDelete, ...prevData]);
          toast.dismiss(toastId);
          toast.success('Відновлено успішно');
        }
      };

      showToast('Співробітник успішно видалений', undoDelete);
    },
    [tableData, table, dataInPage]
  );
  const handleDeleteRows = useCallback(() => {
    const selectToDeleted = tableData.filter((row) => table.selected.includes(row.id));
    const deleteRows = tableData.filter((row) => !table.selected.includes(row.id));

    setTableData(deleteRows);

    const undoDelete = (toastId: string | number | undefined) => {
      if (selectToDeleted.length > 0) {
        setTableData((prevData) => [...selectToDeleted, ...prevData]);
        toast.dismiss(toastId);
        toast.success('Відновлено успішно');
      }
    };
    table.onUpdatePageDeleteRows({
      totalRowsInPage: dataInPage.length,
      totalRowsFiltered: dataFiltered.length,
    });
    showToast('Співробітники успішно видалені', undoDelete);
  }, [tableData, table, dataInPage.length, dataFiltered.length]);

  const handleViewRow = useCallback((id: string) => {
    /*  router.push(paths.dashboard.superAdmin.user.edit(id)); */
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
          {STATUS_OPTIONS.map((tab) => {
            const filteredChecks = tableData.filter((check) => {
              if (tab.value === 'all') return true;
              if (tab.value === 'open') return check.status === CheckStatus.Open;
              if (tab.value === 'paid') return check.status === CheckStatus.Paid;
              if (tab.value === 'cancelled') return check.status === CheckStatus.Cancelled;
              if (tab.value === 'return') return check.status === CheckStatus.Return;
              return false;
            });
            return (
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
                      (tab.value === 'paid' && 'success') ||
                      (tab.value === 'open' && 'warning') ||
                      (tab.value === 'cancelled' && 'error') ||
                      'default'
                    }
                  >
                    {filteredChecks.length}
                  </Label>
                }
              />
            );
          })}
        </Tabs>

        <VisitorsChecksTableToolbar
          filters={filters}
          onResetPage={table.onResetPage}
          dateError={dateError}
        />

        {canReset && (
          <VisitorsChecksTableFiltersResult
            filters={filters}
            totalResults={dataFiltered.length}
            onResetPage={table.onResetPage}
            sx={{ p: 2.5, pt: 0 }}
          />
        )}

        <Box sx={{ position: 'relative' }}>
          <Scrollbar sx={{ minHeight: 444 }}>
            <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 960 }}>
              <TableHeadCustom
                order={table.order}
                orderBy={table.orderBy}
                headLabel={TABLE_HEAD}
                rowCount={dataFiltered.length}
                numSelected={table.selected.length}
                onSort={table.onSort}
                checkboxProps={false}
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
                    <VisitorsChecksTableRow
                      key={row.id}
                      row={row}
                      selected={table.selected.includes(row.id)}
                      onSelectRow={() => table.onSelectRow(row.id)}
                      onDeleteRow={() => handleDeleteRow(row.id)}
                      onViewRow={() => handleViewRow(row.id)}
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
          onPageChange={table.onChangePage}
          onRowsPerPageChange={table.onChangeRowsPerPage}
        />
      </Card>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Видалити"
        content={<>Ви впевнені що хочите видалити ?</>}
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              handleDeleteRows();
              confirm.onFalse();
            }}
          >
            Видалити
          </Button>
        }
      />
    </>
  );
}

// ----------------------------------------------------------------------

type ApplyFilterProps = {
  dateError: boolean;
  inputData: ICheckItem[];
  filters: ICheckTableFilters;
  comparator: (a: any, b: any) => number;
};

function applyFilter({ inputData, comparator, filters, dateError }: ApplyFilterProps) {
  const { status, name, startDate, endDate } = filters;

  const stabilizedThis = inputData.map((el, index) => [el, index] as const);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  inputData = stabilizedThis.map((el) => el[0]);

  if (name) {
    inputData = inputData.filter(
      (check) =>
        check.checkNumber.toLowerCase().indexOf(name.toLowerCase()) !== -1 ||
        check.name.toLowerCase().indexOf(name.toLowerCase()) !== -1 ||
        check.phoneNumber.toLowerCase().indexOf(name.toLowerCase()) !== -1
    );
  }

  if (status !== 'all') {
    inputData = inputData.filter((check) => {
      if (status === 'open') return check.status === CheckStatus.Open;
      if (status === 'paid') return check.status === CheckStatus.Paid;
      if (status === 'cancelled') return check.status === CheckStatus.Cancelled;
      if (status === 'return') return check.status === CheckStatus.Return;
      return false;
    });
  }

  if (!dateError) {
    if (startDate && endDate) {
      inputData = inputData.filter((check) => fIsBetween(check.createdAt, startDate, endDate));
    }
  }

  return inputData;
}
