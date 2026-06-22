import type { DatePickerFormat } from 'src/utils/format-time';

import type { TOrder } from './order';
import type { IImage } from './image';
import type { IDateValue, IDatePickerControl } from './common';
import type { TTransaction, TTransactionStatus } from './transaction';

export type IReceiptTableFilters = {
  search: string;
  status: string;
  startDate: IDatePickerControl;
  endDate: IDatePickerControl;
};

export type TParamsReceipts = {
  limit: string;
  offset: string;
  search?: string;
  date_from?: string | null | undefined;
  date_to?: string | null | undefined;
  receiptStatus?: string;
};

export type TReceiptResponse = {
  successCount: number;
  failureCount: number;
  processingCount: number;
  cancelCount: number;
  openCount: number;
  allCount: number;
  averageReceipt: number;
  tabsterTip: number;
  moneySpent: number;
  receipts: TReceipt[];
  query: TParamsReceipts;
  tabsterCashAmount: number;
  tabsterCardAmount: number;
  tabsterOnlineAmount: number;
  tabsterCashCommissionAmount: number;
  tabsterCardCommissionAmount: number;
  tabsterOnlineCommissionAmount: number;
  generalCommission: number;
};

export type TReceiptItemDish = {
  orderDishId: string;
  dishId: string;
  dishName: string;
  price: number;
  dishImage: IImage;
  percentage: number | null;
};

export type TReceipt = {
  id: string;
  data: { items: TReceiptItemDish[] };
  percentage: number;
  created: DatePickerFormat;
  closedAt: DatePickerFormat | null;
  order: TOrder | null;
  user: {
    id: string;
    name: string;
    phone: string;
    status: string;
    avatar: IImage;
  } | null;
  posterPaymentMethodName: string;
  posterStatus: TTransactionStatus;
  status: TTransactionStatus;
  transaction: TTransaction | null;
};

export type ICheckTableFilters = {
  name: string;
  status: string;
  startDate: IDatePickerControl;
  endDate: IDatePickerControl;
};

export type ICheckProductItem = {
  id: string;
  sku: string;
  name: string;
  price: number;
  coverUrl: string;
  quantity: number;
};

export type ICheckItem = {
  id: string;
  checkNumber: string;
  status: string;
  idUser: string;
  name: string;
  phoneNumber: string;
  avatarUrl: string;
  price: number;
  itemsLength: number;
  items: ICheckProductItem[];
  createdAt: IDateValue;
};

export type TReceiptStats = {
  moneySpent: number;
  averageReceipt: number;
  tabsterTip: number;
  tabsterCashAmount: number;
  tabsterCardAmount: number;
  tabsterOnlineAmount: number;
  tabsterCashCommissionAmount: number;
  tabsterCardCommissionAmount: number;
  tabsterOnlineCommissionAmount: number;
};
