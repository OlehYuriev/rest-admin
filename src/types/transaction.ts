import type { TVisitorsItem } from './visitors';
import type { IMenuPositionItem } from './menu-position';

export type TTransaction = {
  id: string;
  status: TTransactionStatus;
  type: 'online' | 'card' | 'cash' | 'offline';
  orderType: 'PRE_ORDER' | 'COMMON';
  amount: number;
  payUrl: string;
  externalId: string;
  created: string;
  updated: string;
  user_id: string;
  percentage: 50 | 100;
  meta: {
    card: number;
    cash: number;
    cert: number;
    liqpay: number;
    label: string;
  };
  user: TVisitorsItem;
  dishes: IMenuPositionItem[];
};

export type TTransactionStatus = 'processing' | 'success' | 'failed' | 'canceled' | 'open';

