import type { TTransactionStatus } from 'src/types/transaction';

import { ReceiptStatus, TransactionStatus } from '../constants/receipt-status.enum';

export function getReceiptStatus(
  status?: TransactionStatus | TTransactionStatus
): ReceiptStatus | '-' {
  switch (status) {
    case TransactionStatus.success:
      return ReceiptStatus.success;
    case TransactionStatus.failed:
      return ReceiptStatus.failed;
    case TransactionStatus.canceled:
      return ReceiptStatus.canceled;
    case TransactionStatus.processing:
      return ReceiptStatus.processing;
    case TransactionStatus.open:
      return ReceiptStatus.open;
    default:
      return '-';
  }
}
