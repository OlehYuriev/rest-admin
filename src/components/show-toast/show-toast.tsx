import { Button } from '@mui/material';

import { varAlpha } from 'src/theme/styles';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify'; // icon
import styles from './show-toast.module.css';

type UndoFunction = (toastId: string | number | undefined) => void;

export function showToast(message: string, undoAction: UndoFunction) {
  const toastId = toast.success(message, {
    className: `${styles.toast} ${styles.toastCustom}`,
    action: (
      <Button
        onClick={() => {
          undoAction(toastId);
        }}
        sx={{
          marginRight: 4,
          color: 'error.dark',
          bgcolor: (theme) => varAlpha(theme.vars.palette.error.mainChannel, 0.1),
          whiteSpace: 'nowrap',
          minWidth: 'auto',
        }}
      >
        <Iconify icon="ph:arrow-bend-up-right-bold" mr={1} />
        Відмінити
      </Button>
    ),
  });
}
