import type { TReceipt } from './receipt';
import type { TOrderDishes } from './orderDishes';
import type { TTransaction } from './transaction';

export type TOrder = {
  id: string;
  number: string;
  created: string;
  updated: string;
  reservation_id: string;
  reservation_number: string;
  externalId: number;
  status: string;
  serving_type: 'immediately-on-the-table' | 'upon-request' | 'when-ready';
  transactions: TTransaction[];
  generalAmount: number;
  orderDishes: TOrderDishes[];
  receipts: TReceipt[];
};
