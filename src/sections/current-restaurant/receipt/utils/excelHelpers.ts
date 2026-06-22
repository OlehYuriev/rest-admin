import type ExcelJS from 'exceljs';
import type { TReceipt } from 'src/types/receipt';
import type { GroupedItem } from 'src/utils/group-items';
import type { TOrderDishes } from 'src/types/orderDishes';

import { fDate } from 'src/utils/format-time';
import { addComma } from 'src/utils/format-number';

import { GRAY_FILL, THICK_BLACK_BORDER } from '../constants/constants';

export function createWorksheet(workbook: ExcelJS.Workbook): ExcelJS.Worksheet {
  const worksheet = workbook.addWorksheet('Звіт');

  // Встановлюємо ширину заголовків
  worksheet.columns = [
    { key: 'no', width: 5 },
    { key: 'externalId', width: 25 },
    { key: 'date', width: 15 },
    { key: 'orderNumber', width: 20 },
    { key: 'reservationId', width: 20 },
    { key: 'itemsCount', width: 12 },
    { key: 'pricePerUnit', width: 15 },
    { key: 'totalPrice', width: 18 },
    { key: 'paymentType', width: 15 },
  ];

  return worksheet;
}

//-------------------------------------------------------------

export function addOrderRow(worksheet: ExcelJS.Worksheet, row: TReceipt, index: number) {
  const dataRow = worksheet.addRow([
    index + 1,
    row?.order?.externalId || '',
    fDate(row.created, 'DD.MM.YYYY'),
    row?.order?.number || '',
    row?.order?.reservation_number || '',
    row?.data?.items?.length || 0,
    '',
    row?.transaction && row?.transaction?.percentage === 50
      ? `${addComma(row?.transaction?.amount ? Number(row?.transaction?.amount) * 2 : 0)}`
      : row?.transaction
        ? `${addComma(row?.transaction?.amount)}`
        : row?.order?.generalAmount
          ? `${addComma(row?.order?.generalAmount)}`
          : '-',
    row?.transaction?.type === 'online'
      ? 'Онлайн'
      : row?.transaction?.type === 'offline'
        ? 'Офлайн'
        : 'Не оплачено',
  ]);
  dataRow.eachCell((cell) => {
    cell.fill = GRAY_FILL;
    cell.border = {
      top: THICK_BLACK_BORDER,
      left: THICK_BLACK_BORDER,
      bottom: THICK_BLACK_BORDER,
      right: THICK_BLACK_BORDER,
    };
  });
}

//-------------------------------------------------------------

export function addDishDetails(
  worksheet: ExcelJS.Worksheet,
  item: GroupedItem<TOrderDishes>,
  idx: number,
  combinedDishes: GroupedItem<TOrderDishes>[]
) {
  const detailRow = worksheet.addRow([
    '', // №
    item?.dish.translations[0]?.name || '',
    '',
    '',
    '',
    `x${item.quantity}` || '',
    addComma(item.dish.price) || '',
    addComma(item.priceAll) || '',
    '',
  ]);
  worksheet.mergeCells(`B${detailRow.number}:E${detailRow.number}`);

  rowsBorder(detailRow);

  if (item.modifiers && item.modifiers.length > 0) {
    addModifierRows(worksheet, item.modifiers, idx, combinedDishes.length);
  } else if (idx === combinedDishes.length - 1) {
    detailRow.eachCell((cell) => {
      cell.border = { ...cell.border, bottom: THICK_BLACK_BORDER };
    });
  }
}

//-------------------------------------------------------------

function addModifierRows(
  worksheet: ExcelJS.Worksheet,
  modifiers: TOrderDishes['modifiers'],
  dishIdx: number,
  totalDishes: number
) {
  modifiers?.forEach((m, modIdx) => {
    const sum = m.price * m.quantity;

    const modRow = worksheet.addRow([
      '',
      `— ${m.modifier_name}`,
      '',
      '',
      '',
      `x${m.quantity}`,
      addComma(m.price),
      addComma(sum),
      '',
    ]);

    worksheet.mergeCells(`B${modRow.number}:E${modRow.number}`);

    rowsBorder(modRow);
    // якщо це останній модифікатор останньої страви → жирний низ
    if (dishIdx === totalDishes - 1 && modIdx === modifiers.length - 1) {
      modRow.eachCell((cell) => {
        cell.border = { ...cell.border, bottom: THICK_BLACK_BORDER };
      });
    }
  });
}

//-------------------------------------------------------------

function rowsBorder(row: ExcelJS.Row) {
  const firstCell = row.getCell(1);
  const lastCell = row.getCell(9);

  firstCell.border = { left: THICK_BLACK_BORDER, right: THICK_BLACK_BORDER };
  lastCell.border = { right: THICK_BLACK_BORDER, left: THICK_BLACK_BORDER };

  firstCell.fill = GRAY_FILL;
  lastCell.fill = GRAY_FILL;
}

//-------------------------------------------------------------

export function addHeaderRow(worksheet: ExcelJS.Worksheet, headersRow: string[]) {
  const headerRow = worksheet.addRow(headersRow);
  headerRow.eachCell((cell) => {
    cell.font = { bold: true };
  });
  headerRow.eachCell((cell) => {
    cell.border = {
      top: THICK_BLACK_BORDER,
      left: THICK_BLACK_BORDER,
      bottom: THICK_BLACK_BORDER,
      right: THICK_BLACK_BORDER,
    };
  });
}
