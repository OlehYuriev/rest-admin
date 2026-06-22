import type { TReceipt } from 'src/types/receipt';

import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

import { Button } from '@mui/material';

import { getCombinedDishes } from 'src/utils/get-combined-dshes';

import { HEADERS_RECEIPT_XLS } from './constants/constants';
import { addOrderRow, addHeaderRow, addDishDetails, createWorksheet } from './utils/excelHelpers';

type Props = {
  tableData: TReceipt[];
};

export function ReceiptReportButton({ tableData }: Props) {
  const handleExport = async () => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = createWorksheet(workbook);

    tableData.forEach((row, index) => {
      // Додаємо заголовки
      addHeaderRow(worksheet, HEADERS_RECEIPT_XLS);
      // Додаємо основну інформацію
      addOrderRow(worksheet, row, index);
      // Детали - блюда

      const combinedDishes = getCombinedDishes(row?.order?.orderDishes);
      if (combinedDishes && combinedDishes.length > 0) {
        combinedDishes.forEach((item, idx) => {
          addDishDetails(worksheet, item, idx, combinedDishes);
        });
      }

      // Можно добавить пустую строку между позициями
      worksheet.addRow([]);
      worksheet.addRow([]);
      worksheet.addRow([]);
    });

    // Сохраняем в буфер и создаём Blob для скачивания
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    saveAs(blob, 'Звіт.xlsx');
  };

  return (
    <Button type="button" variant="contained" onClick={handleExport}>
      Згенерувати .xlsx звіт
    </Button>
  );
}
