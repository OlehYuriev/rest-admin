import type { TReceiptStats } from 'src/types/receipt';

import { Box } from '@mui/material';

import { addComma } from 'src/utils/format-number';

type Props = {
  receiptStats: TReceiptStats;
  counts: number;
};
export function ReceiptComissionAmount({ receiptStats, counts }: Props) {
  return (
    <>
      <Box sx={{ p: 2.5, pt: 0, display: { md: 'flex' }, gap: 4 }}>
        <Box>
          <Box component="h4">Всього сплачених чеків: {counts || 0}</Box>
          <Box component="h4">Сума сплачених чеків: {addComma(receiptStats.moneySpent)} грн </Box>
        </Box>
        <Box>
          <Box component="h4">Середній чек: {addComma(receiptStats.averageReceipt)} грн </Box>
          <Box component="h4">До оплати (15%): {addComma(receiptStats.tabsterTip)} грн </Box>
        </Box>
      </Box>
      <Box sx={{ p: 2.5, pt: 0, display: { md: 'flex' }, gap: 4 }}>
        <Box>
          <Box component="h4">
            Сплачених онлайн через лікпей: {addComma(receiptStats.tabsterOnlineAmount)} грн{' '}
          </Box>
          <Box component="h4">
            Сплачених готівкою: {addComma(receiptStats.tabsterCashAmount)} грн{' '}
          </Box>
          <Box component="h4">
            Сплачених терміналом в закладі: {addComma(receiptStats.tabsterCardAmount)} грн{' '}
          </Box>
        </Box>
        <Box>
          <Box component="h4">
            Комісія лікпей: {addComma(receiptStats.tabsterOnlineCommissionAmount)} грн{' '}
          </Box>
          <Box component="h4">
            Комісія готівка: {addComma(receiptStats.tabsterCashCommissionAmount)} грн{' '}
          </Box>
          <Box component="h4">
            Комісія термінал: {addComma(receiptStats.tabsterCardCommissionAmount)} грн{' '}
          </Box>
        </Box>
      </Box>
    </>
  );
}
