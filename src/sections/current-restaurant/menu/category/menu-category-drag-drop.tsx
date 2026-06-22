import type { useTable } from 'src/components/table';
import type { Dispatch, SetStateAction } from 'react';
import type { UseMutationResult } from '@tanstack/react-query';
import type { IMenuCategoryItem } from 'src/types/menu-category';

import { useCallback } from 'react';
import { Draggable, Droppable, DragDropContext, type DropResult } from '@hello-pangea/dnd';

import { TableBody } from '@mui/material';

import { MenuCategoryTableRow } from './menu-category-table-row';

import type { priorityTableData } from '../hooks/use-change-priority';

const reorder = (
  list: IMenuCategoryItem[],
  startIndex: number,
  endIndex: number
): IMenuCategoryItem[] => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);

  return result;
};
type TableInstance = ReturnType<typeof useTable>;
type Props = {
  tableData: IMenuCategoryItem[];
  setTableData: Dispatch<SetStateAction<IMenuCategoryItem[]>>;
  table: TableInstance;
  dataFiltered: IMenuCategoryItem[];
  dataInPage: IMenuCategoryItem[];
  handleDeleteRows: (ids: string[]) => Promise<void>;
  changePriorityMutation: UseMutationResult<IMenuCategoryItem, Error, priorityTableData[], unknown>;
};
export function MenuCategoryDragDrop({
  tableData,
  setTableData,
  table,
  dataFiltered,
  dataInPage,
  handleDeleteRows,
  changePriorityMutation,
}: Props) {
  const getCurrentPageData = (
    data: IMenuCategoryItem[],
    startIndex: number,
    endIndex: number
  ): IMenuCategoryItem[] => data.slice(startIndex, endIndex);

  const replacePageData = (
    original: IMenuCategoryItem[],
    pageData: IMenuCategoryItem[],
    startIndex: number
  ): IMenuCategoryItem[] => {
    const result = [...original];
    for (let i = 0; i < pageData.length; i += 1) {
      result[startIndex + i] = pageData[i];
    }
    return result;
  };

  const assignPriorities = (data: IMenuCategoryItem[]): IMenuCategoryItem[] =>
    data.map((item, index) => ({ ...item, priority: index + 1 }));

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const startIndex = table.page * table.rowsPerPage;
    const endIndex = startIndex + table.rowsPerPage;

    const originalTableData = [...tableData];
    const currentPageData = getCurrentPageData(tableData, startIndex, endIndex);

    const reorderedPageData = reorder(
      currentPageData,
      result.source.index,
      result.destination.index
    );

    const updatedTableData = replacePageData(originalTableData, reorderedPageData, startIndex);
    const newTableData = assignPriorities(updatedTableData);

    hendleChangePriority(newTableData, originalTableData);
  };

  const hendleChangePriority = useCallback(
    (newTableData: IMenuCategoryItem[], originalTableData: IMenuCategoryItem[]) => {
      setTableData(newTableData);
      const priorityTableData = newTableData.map((item) => ({
        id: item.id,
        priority: item.priority,
      }));
      changePriorityMutation.mutate(priorityTableData, {
        onError: () => {
          setTableData(originalTableData);
        },
      });
    },
    [changePriorityMutation, setTableData]
  );

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="droppable">
        {(provided) => (
          <TableBody {...provided.droppableProps} ref={provided.innerRef}>
            {dataFiltered
              .slice(
                table.page * table.rowsPerPage,
                table.page * table.rowsPerPage + table.rowsPerPage
              )
              .map((row, index) => (
                <Draggable key={row.id} draggableId={row.id} index={index}>
                  {(draggableProvided, snapshot) => (
                    <MenuCategoryTableRow
                      row={row}
                      selected={table.selected.includes(row.id)}
                      onSelectRow={() => table.onSelectRow(row.id)}
                      onDeleteRow={() => handleDeleteRows([row.id])}
                      //
                      dragRef={draggableProvided.innerRef}
                      dragProps={draggableProvided.draggableProps}
                      dragHandleProps={draggableProvided.dragHandleProps}
                      isDragging={snapshot.isDragging}
                      style={draggableProvided.draggableProps.style}
                    />
                  )}
                </Draggable>
              ))}

            {provided.placeholder}
          </TableBody>
        )}
      </Droppable>
    </DragDropContext>
  );
}
