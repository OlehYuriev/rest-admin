import type { TReceipt } from 'src/types/receipt';

import { toast } from 'sonner';
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';

import { useBoolean } from 'src/hooks/use-boolean';

import { fDateTime } from 'src/utils/format-time';
import { addComma } from 'src/utils/format-number';
import { handleError } from 'src/utils/errorHandler';

import { syncReceipt } from 'src/api/receipts';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

import { ReceiptTableDishes } from './receipt-table-dishes';
import { getReceiptStatus } from './utils/get-receipt-status';
import { TransactionStatus } from './constants/receipt-status.enum';

// ----------------------------------------------------------------------

type Props = {
  row: TReceipt;
  onViewRow: () => void;
};

export function ReceiptTableRow({ row, onViewRow }: Props) {
  const collapse = useBoolean();

  const dishes = row?.order?.orderDishes;
  const [isSyncing, setIsSyncing] = useState(false);
  const queryClient = useQueryClient();

  const refetchReceipts = () => {
    queryClient.invalidateQueries({ queryKey: ['receipt'] });
  };
  async function handleSyncReceipt() {
    try {
      setIsSyncing(true);
      const response = await syncReceipt(row.id);
      if (response.status !== row.status) {
        const statusReceipt = getReceiptStatus(response?.status);
        refetchReceipts();
        toast.success(`Чек тепер зі статусом ${statusReceipt}`);
      } else {
        toast.success('Чек не змінився');
      }
    } catch (error) {
      console.error(error);
      handleError(error);
    } finally {
      setIsSyncing(false);
    }
  }

  const renderPrimary = (
    <TableRow hover tabIndex={-1}>
      <TableCell align="center"> {fDateTime(row.created, 'DD.MM.YYYY')} </TableCell>
      <TableCell align="center"> {fDateTime(row?.closedAt, 'DD.MM.YYYY') || '-'} </TableCell>
      <TableCell> {row?.transaction?.externalId || '-'} </TableCell>
      <TableCell align="center">{row?.order?.externalId || '-'}</TableCell>
      <TableCell align="center">{row?.order?.reservation_number || ''}</TableCell>
      <TableCell align="center">
        <Link color="inherit" onClick={onViewRow} sx={{ cursor: 'pointer' }}>
          {row?.order?.number || ''}
        </Link>
      </TableCell>

      <TableCell>
        <Stack spacing={2} direction="row" alignItems="center">
          <Avatar alt={row?.user?.name || ''} src={row?.user?.avatar?.m || ''} />

          <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
            <Box component="span">{row?.user?.name || ''}</Box>
            <Box component="span" sx={{ color: 'text.disabled' }}>
              {row?.user?.phone || ''}
            </Box>
          </Stack>
        </Stack>
      </TableCell>
      <TableCell align="center"> {dishes?.length || 0} </TableCell>
      <TableCell>
        {row?.transaction && row?.transaction?.percentage === 50
          ? `${addComma(row?.transaction?.amount ? Number(row?.transaction?.amount) * 2 : 0)} грн`
          : row?.transaction
            ? `${addComma(row?.transaction?.amount)} грн`
            : row?.order?.generalAmount
              ? `${addComma(row?.order?.generalAmount)} грн`
              : '-'}
      </TableCell>
      <TableCell>
        {row?.posterPaymentMethodName ??
          (row?.transaction?.type === 'online'
            ? 'Онлайн'
            : row?.transaction?.type === 'offline'
              ? 'Офлайн'
              : 'Не оплачено')}
      </TableCell>

      <TableCell align="center">
        {row?.transaction && row?.transaction?.percentage
          ? `${row?.transaction?.percentage}%`
          : '0%'}
      </TableCell>
      <TableCell>
        <Label
          variant="soft"
          color={
            (row?.posterStatus === TransactionStatus.success && 'success') ||
            (row?.posterStatus === TransactionStatus.canceled && 'error') ||
            (row?.posterStatus === TransactionStatus.processing && 'warning') ||
            (row?.posterStatus === TransactionStatus.open && 'info') ||
            'default'
          }
        >
          {getReceiptStatus(row?.posterStatus)}
        </Label>
      </TableCell>
      <TableCell>
        <Label
          variant="soft"
          color={
            (row?.status === TransactionStatus.success && 'success') ||
            (row?.status === TransactionStatus.canceled && 'error') ||
            (row?.status === TransactionStatus.processing && 'warning') ||
            (row?.status === TransactionStatus.open && 'info') ||
            'default'
          }
        >
          {getReceiptStatus(row?.status)}
        </Label>
      </TableCell>
      <TableCell align="center">
        <Label
          variant="soft"
          color={(row?.transaction?.meta?.label === 'Чек табстер' && 'success') || 'warning'}
        >
          {row?.transaction?.meta?.label || '-'}
        </Label>
      </TableCell>
      <TableCell align="right" sx={{ px: 1, whiteSpace: 'nowrap' }}>
        <IconButton
          color={collapse.value ? 'inherit' : 'default'}
          onClick={collapse.onToggle}
          sx={{ ...(collapse.value && { bgcolor: 'action.hover' }) }}
        >
          <Iconify icon="eva:arrow-ios-downward-fill" />
        </IconButton>

        <Tooltip title="Сінхронізувати чек">
          <IconButton color="primary" onClick={() => handleSyncReceipt()} disabled={isSyncing}>
            <Iconify icon="mdi:cached" />
          </IconButton>
        </Tooltip>
      </TableCell>
    </TableRow>
  );

  const renderSecondary = <ReceiptTableDishes dishes={dishes} collapse={collapse.value} />;

  return (
    <>
      {renderPrimary}

      {renderSecondary}
    </>
  );
}
