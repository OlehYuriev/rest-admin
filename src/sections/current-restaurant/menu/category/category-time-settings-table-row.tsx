import type { TSchedule } from 'src/types/schedule';

import { toast } from 'sonner';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';

import { useBoolean } from 'src/hooks/use-boolean';

import { handleError } from 'src/utils/errorHandler';

import { deleteSchedule } from 'src/api/schedule';

import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';

import { DAY_OF_WEEK_SHORT_UA } from './constants';
import { CategoryTimeModalForm } from './category-time-modal-form';

// ----------------------------------------------------------------------

type Props = {
  row: TSchedule;
  index: number;
  fetchData: () => Promise<void>;
  totalItems: number;
};

export function CategoryTimeSettingsRow({ row, index, fetchData, totalItems }: Props) {
  const confirm = useBoolean();
  const quickEdit = useBoolean();
  async function handleDelete() {
    try {
      await deleteSchedule(row?.id || '');
      await fetchData();
      confirm.onFalse();
      toast.success('Видалено успішно!');
    } catch (e) {
      console.log(e);
      handleError(e);
    }
  }
  const renderPrimary = (
    <>
      <CategoryTimeModalForm
        currentUser={row}
        open={quickEdit.value}
        onClose={quickEdit.onFalse}
        categoryId={row?.id}
        fetchData={fetchData}
        totalItems={totalItems}
      />
      <TableRow hover tabIndex={-1}>
        <TableCell>{index + 1 || ''}</TableCell>
        <TableCell>{row?.name || ''}</TableCell>
        <TableCell>
          {row?.scheduleType ? (row.scheduleType === 'show_only' ? 'Показ' : 'Приховування') : ''}
        </TableCell>
        <TableCell>
          {(row?.daysOfWeek ?? []).map((day) => DAY_OF_WEEK_SHORT_UA[day]).join(', ')}
        </TableCell>
        <TableCell>
          {row?.startTime.slice(0, 5) || ''} - {row?.endTime.slice(0, 5) || ''}
        </TableCell>
        <TableCell align="right" sx={{ px: 1, whiteSpace: 'nowrap' }}>
          <Stack direction="row" alignItems="center">
            <Tooltip title="Редагування" placement="top" arrow>
              <IconButton
                onClick={() => {
                  quickEdit.onTrue();
                }}
              >
                <Iconify icon="solar:pen-bold" />
              </IconButton>
            </Tooltip>

            <IconButton
              onClick={() => {
                confirm.onTrue();
              }}
            >
              <Iconify icon="solar:trash-bin-trash-bold" color="error.main" />
            </IconButton>
          </Stack>
        </TableCell>
      </TableRow>
      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Ви впевнені, що хочете видалити розклад?"
        maxWidth="sm"
        action={
          <Button variant="contained" color="error" onClick={() => handleDelete()}>
            Видалити
          </Button>
        }
      />
    </>
  );

  return <>{renderPrimary}</>;
}
