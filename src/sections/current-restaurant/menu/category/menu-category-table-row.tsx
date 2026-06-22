import type { IMenuCategoryItem } from 'src/types/menu-category';
// ----------------------------------------------------------------------

import type { DraggableProvidedDragHandleProps } from '@hello-pangea/dnd';

import { Link as RouterLink } from 'react-router-dom';

import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Link, Button, Tooltip, Checkbox } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useNavigationInfo } from 'src/hooks/use-navigation-info';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';

import { isAllowedCategory } from './utils/utils';

type Props = {
  row: IMenuCategoryItem;
  selected: boolean;
  onSelectRow: () => void;
  onDeleteRow: () => void;

  dragRef?: React.Ref<any>;
  dragProps?: React.HTMLAttributes<HTMLElement>;
  dragHandleProps: DraggableProvidedDragHandleProps | null;
  isDragging?: boolean;
  style?: React.CSSProperties;
};

export function MenuCategoryTableRow({
  row,
  selected,
  onSelectRow,
  onDeleteRow,
  dragRef,
  dragProps,
  dragHandleProps,
  isDragging,
  style,
}: Props) {
  const confirm = useBoolean();
  const { goToEditPage } = useNavigationInfo();

  const notCategory = isAllowedCategory(row);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!notCategory) return;
    goToEditPage(paths.dashboard.menu.categoryEdit(row?.id));
  };

  const combinedStyle = {
    background: isDragging ? '#f0f0f0' : undefined,
    ...style,
  };
  return (
    <>
      <TableRow
        ref={dragRef}
        {...dragProps}
        {...dragHandleProps}
        style={combinedStyle}
        hover
        selected={selected}
        aria-checked={selected}
        tabIndex={-1}
        sx={{ cursor: 'grab' }}
      >
        <TableCell padding="checkbox">
          {notCategory && <Checkbox id={row.id} checked={selected} onClick={onSelectRow} />}
        </TableCell>

        <TableCell width={isDragging ? '100%' : undefined}>
          <Stack direction="row" alignItems="center">
            <Stack sx={{ typography: 'body2' }}>
              <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
                <Link
                  component={RouterLink}
                  color="inherit"
                  to={paths.dashboard.menu.categoryEdit(row?.id)}
                  onClick={handleClick}
                >
                  {row?.translations?.ua?.name || row?.translations?.en?.name || ''}
                </Link>
              </Stack>
            </Stack>
          </Stack>
        </TableCell>
        <TableCell align="center" sx={{ textWrap: 'nowrap' }}>
          {row?.scheduled ? 'За розкладом' : 'Цілодобово'}
        </TableCell>
        <TableCell align="center">
          <Link
            component={RouterLink}
            color="inherit"
            to={`${paths.dashboard.menu.position}?category=${row?.id}`}
          >
            {row?.positionsCount || 0}
          </Link>
        </TableCell>
        <TableCell align="center" sx={{ pl: isDragging ? '108px' : undefined }}>
          {row?.priority || ''}
        </TableCell>

        <TableCell key="status" sx={{ pl: isDragging ? '50px' : undefined }}>
          <Label
            variant="soft"
            color={
              (row.status === 'open' && 'info') ||
              (row.status === 'hidden' && 'warning') ||
              'default'
            }
          >
            {row.status === 'open'
              ? 'Опубліковано'
              : row.status === 'hidden'
                ? 'Сховано'
                : 'Невідомий статус'}
          </Label>
        </TableCell>

        <TableCell>
          {notCategory && (
            <Stack direction="row" alignItems="center">
              <Tooltip title="Редагування" placement="top" arrow>
                <Link
                  component={RouterLink}
                  to={paths.dashboard.menu.categoryEdit(row?.id)}
                  sx={{ cursor: 'pointer' }}
                >
                  <IconButton>
                    <Iconify icon="solar:pen-bold" />
                  </IconButton>
                </Link>
              </Tooltip>

              <IconButton
                onClick={() => {
                  confirm.onTrue();
                }}
              >
                <Iconify icon="solar:trash-bin-trash-bold" color="error.main" />
              </IconButton>
            </Stack>
          )}
        </TableCell>
      </TableRow>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title={`Ви впевнені, що хочете видалити категорію ${row?.translations?.ua?.name}?`}
        maxWidth="sm"
        action={
          <Button variant="contained" color="error" onClick={onDeleteRow}>
            Видалити
          </Button>
        }
      />
    </>
  );
}
