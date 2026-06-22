import type ExcelJS from 'exceljs';

import { TabsStatus, TransactionStatus } from './receipt-status.enum';

export const ORDER_STATUS_OPTIONS_RECEIPT = [
  { value: TransactionStatus.open, label: TabsStatus.open },
  { value: TransactionStatus.processing, label: TabsStatus.processing },
  { value: TransactionStatus.success, label: TabsStatus.success },
  { value: TransactionStatus.canceled, label: TabsStatus.canceled },
];
export const STATUS_OPTIONS_RECEIPT = [
  { value: 'all', label: 'Усі' },
  ...ORDER_STATUS_OPTIONS_RECEIPT,
];

export const TABLE_HEAD_RECEIPT = [
  { id: 'created', label: 'Час відкритя чеку', minWidth: 180, align: 'center' },
  { id: 'closedAt', label: 'Час закриття чеку', minWidth: 180, align: 'center' },
  { id: 'transaction.externalId', label: 'Номер транзакції LiqPay', minWidth: 280 },
  { id: 'order.externalId', label: '№ Poster чеку', minWidth: 160, align: 'center' },
  { id: 'order.reservation_number', label: 'ID Бронювання', minWidth: 160, align: 'center' },
  {
    id: 'order.number',
    label: 'ID замовлення Табстер',
    minWidth: 240,
    align: 'center',
  },

  { id: 'user.name', label: 'Користувач' },
  {
    id: 'itemsLength ',
    label: 'Позиції',
    minWidth: 120,
    align: 'center',
  },
  { id: 'transaction.amount', label: 'Сума', minWidth: 180 },
  { id: 'transaction.type', label: 'Оплата', minWidth: 120 },

  { id: 'transaction.percentage', label: 'Cплачено %', minWidth: 150, align: 'center' },
  { id: 'posterStatus', label: 'Статус Poster', minWidth: 150 },
  { id: 'status', label: 'Статус', minWidth: 110 },
  { id: 'transaction.meta.label', label: 'Чек Tabster/Poster', minWidth: 210, align: 'center' },
  { id: '', minWidth: 88 },
];

export const TABLE_HEAD_POSITIONS_RECEIPT = [
  { id: 'item.dishName', label: 'Страва' },
  { id: 'item.quantity', label: 'Кількість позицій' },
  { id: 'item.price', label: 'Ціна за од./100 грам' },
  { id: 'item.priceAll', label: 'Всього' },
];

export const HEADERS_RECEIPT_XLS = [
  '№',
  'Номер чеку Poster',
  'Дата',
  'Номер замовлення',
  'Айді бронювання',
  'К-ть позицій',
  'Ціна за 1од',
  'Сума чеку грн',
  'Тип оплати',
];

export const THICK_BLACK_BORDER: Partial<ExcelJS.Border> = {
  style: 'thick',
  color: { argb: 'FF000000' },
};

export const GRAY_FILL: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FFD3D3D3' },
};
