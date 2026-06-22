import type { UseMutationResult } from '@tanstack/react-query';
import type { TFetchCategoriesParams } from 'src/api/category';
import type { IMenuCategoryItem, IMenuCategoryTableFilters } from 'src/types/menu-category';

import { useSearchParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Table from '@mui/material/Table';
import { Box, Button, Tooltip, IconButton } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';
import useScrollRestoration from 'src/hooks/useScrollRestoration';
import { useSyncSearchParams } from 'src/hooks/use-sync-search-params';
import { useCategoryQuery, usePositionQuery } from 'src/hooks/menuQuery';
import { useTablePaginationParams } from 'src/hooks/use-table-pagination-params';
import { useRestoreScrollFromStorage } from 'src/hooks/use-restore-scroll-from-storage';

import { handleError } from 'src/utils/errorHandler';

import { fetchPositions } from 'src/api/positions';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { LoadingScreen } from 'src/components/loading-screen';
import { ScrollbarWithTransform } from 'src/components/scrollbar';
import {
  useTable,
  rowInPage,
  TableCard,
  applyFilter,
  getComparator,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import { isAllowedCategory } from '../category/utils/utils';
import { _status, usersHeadCells } from '../category/constants';
import { useDeleteCategoryMutation } from '../hooks/use-delete-category';
import { useChangePriorityMutation } from '../hooks/use-change-priority';
import { MenuCategoryDragDrop } from '../category/menu-category-drag-drop';
import { MenuCategoryTableToolbar } from '../category/menu-category-table-toolbar';

import type { priorityTableData } from '../hooks/use-change-priority';

export const MenuCategoryListView = () => {
  const confirm = useBoolean();
  const [searchParams, setSearchParams] = useSearchParams();

  const { rowsPerPage, page } = useTablePaginationParams();

  const table = useTable({
    defaultRowsPerPage: rowsPerPage,
    defaultCurrentPage: page,
  });
  const filters = useSetState<IMenuCategoryTableFilters>({
    name: searchParams.get('name') || '',
    status: searchParams.get('status') ? searchParams.get('status')!.split(',') : [],
  });

  // ----------------------------------------------------------------------

  const params: TFetchCategoriesParams = useMemo(() => {
    const computedParams: TFetchCategoriesParams = {};

    if (filters.state.name.trim()) {
      computedParams.search = filters.state.name.trim();
    }

    if (filters.state.status.length > 0) {
      computedParams.status = filters.state.status.join(',');
    }

    return computedParams;
  }, [filters.state.name, filters.state.status]);

  // ----------------------------------------------------------------------
  const paramsUrl = useMemo(
    () => ({
      page: (table.page + 1).toString(),
      rowsPerPage: table.rowsPerPage.toString(),
      ...(filters.state.name && { name: filters.state.name }),
      ...(filters.state.status.length > 0 && { status: filters.state.status.join(',') }),
    }),
    [table.page, table.rowsPerPage, filters.state.name, filters.state.status]
  );

  useSyncSearchParams(paramsUrl, setSearchParams);

  // ----------------------------------------------------------------------

  const { data: categories } = useCategoryQuery(params);
  const { data: positions } = usePositionQuery();
  const deleteCategoryMutation = useDeleteCategoryMutation(params);
  const changePriorityMutation: UseMutationResult<
    IMenuCategoryItem,
    Error,
    priorityTableData[],
    unknown
  > = useChangePriorityMutation(params);
  const isReady = !!categories && !!positions;
  useRestoreScrollFromStorage(!isReady);
  const [tableData, setTableData] = useState<IMenuCategoryItem[]>([]);

  useEffect(() => {
    if (isReady) {
      const grouped = positions.reduce<Record<string, (typeof positions)[0][]>>((acc, p) => {
        (acc[p.category_id] ||= []).push(p);
        return acc;
      }, {});

      setTableData(
        categories.map((cat) => ({
          ...cat,
          positionsCount: grouped[cat.id]?.length || 0,
        }))
      );
    }
  }, [categories, positions, isReady]);
  useScrollRestoration(!isReady);

  // ----------------------------------------------------------------------

  const dataFiltered = applyFilter<IMenuCategoryItem>({
    inputData: tableData,
    comparator: getComparator(table.order, table.orderBy),
  });

  const dataInPage = rowInPage(dataFiltered, table.page, table.rowsPerPage);

  // ----------------------------------------------------------------------

  // фільтрація вибраних
  const filteredIds = table.selected.filter((id) => {
    const category = tableData.find((c) => c.id === id);
    return isAllowedCategory(category);
  });

  // фільтрація рядків
  const allowedIdsData = dataFiltered.filter(isAllowedCategory);

  // ----------------------------------------------------------------------
  const queryClient = useQueryClient();
  const checkCategoriesHasPositions = useCallback(
    async (ids: string[]) => {
      // 1️⃣ пробуем взять из кеша
      const cachedPositions = queryClient.getQueryData<{ category_id: string }[]>([
        'position',
        'all',
      ]);
      console.log('cachedPositions', cachedPositions);
      if (cachedPositions) {
        return ids.filter((id) => cachedPositions.some((p) => p.category_id === id));
      }

      // 2️⃣ если кеша нет — идем в API
      const response = await fetchPositions({
        category_ids: ids.join(','),
      });

      return response.map((p) => p.category_id);
    },
    [queryClient]
  );

  const handleDeleteRows = useCallback(
    async (ids: string[]) => {
      try {
        const blockedIds = await checkCategoriesHasPositions(ids);

        if (blockedIds.length > 0) {
          const names = tableData
            .filter((item) => blockedIds.includes(item.id))
            .map((item) => item.translations.ua.name);

          toast.error(
            `Категорії ${names.join(', ')} не можна видалити, оскільки вона містить страви`
          );
          return;
        }

        deleteCategoryMutation.mutate(ids, {
          onError: (error) => {
            toast.error('Не удалось удалить категории');
            handleError(error);
          },
          onSuccess: () => {
            toast.success('Категории успешно удалены');
          },
        });

        table.onUpdatePageDeleteRows({
          totalRowsInPage: dataInPage.length,
          totalRowsFiltered: dataFiltered.length,
        });
      } catch (error) {
        console.log(error);
        handleError(error);
      }
    },
    [
      checkCategoriesHasPositions,
      dataFiltered.length,
      dataInPage.length,
      deleteCategoryMutation,
      table,
      tableData,
    ]
  );

  return (
    <>
      {!isReady ? (
        <LoadingScreen />
      ) : (
        <TableCard>
          <MenuCategoryTableToolbar
            filters={filters}
            onResetPage={table.onResetPage}
            options={{ status: _status }}
            totalResults={allowedIdsData.length}
          />

          <Box sx={{ position: 'relative' }}>
            <TableSelectedAction
              dense={table.dense}
              numSelected={filteredIds.length}
              rowCount={allowedIdsData.length}
              onSelectAllRows={(checked) =>
                table.onSelectAllRows(
                  checked,
                  allowedIdsData.map((row) => row.id)
                )
              }
              action={
                <Tooltip title="Видалити">
                  <IconButton color="error" onClick={confirm.onTrue}>
                    <Iconify icon="solar:trash-bin-trash-bold" />
                  </IconButton>
                </Tooltip>
              }
            />

            <ScrollbarWithTransform dense={table.dense}>
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 760 }}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={usersHeadCells}
                  rowCount={allowedIdsData.length}
                  numSelected={filteredIds.length}
                  onSort={table.onSort}
                  onSelectAllRows={(checked) =>
                    table.onSelectAllRows(
                      checked,
                      allowedIdsData.map((row) => row.id)
                    )
                  }
                />

                <MenuCategoryDragDrop
                  tableData={tableData}
                  setTableData={setTableData}
                  table={table}
                  dataFiltered={dataFiltered}
                  dataInPage={dataInPage}
                  handleDeleteRows={handleDeleteRows}
                  changePriorityMutation={changePriorityMutation}
                />
              </Table>
            </ScrollbarWithTransform>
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
        </TableCard>
      )}

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Ви впевнені, що хочете видалити категорії?"
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              handleDeleteRows(filteredIds);
              confirm.onFalse();
            }}
          >
            Видалити
          </Button>
        }
      />
    </>
  );
};
