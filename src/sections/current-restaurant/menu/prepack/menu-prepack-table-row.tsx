import type { TPrepackItem } from 'src/types/prepack';

import { Link as RouterLink } from 'react-router-dom';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Button, Tooltip, MenuList, MenuItem, ListItemText } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useNavigationInfo } from 'src/hooks/use-navigation-info';

import { fDate } from 'src/utils/format-time';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { usePopover, CustomPopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

type Props = {
  row: TPrepackItem;
  selected: boolean;
  onDeleteRow: () => void;
};

export function MenuPrepackTableRow({ row, selected, onDeleteRow }: Props) {
  const confirm = useBoolean();
  const popover = usePopover();
  const { goToEditPage } = useNavigationInfo();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    goToEditPage(paths.dashboard.menu.prepackEdit(row?.id));
  };

  return (
    <>
      <TableRow hover selected={selected} aria-checked={selected} tabIndex={-1}>
        <TableCell>
          <Stack direction="row" alignItems="center">
            <Stack sx={{ typography: 'body2' }}>
              <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
                <Link
                  component={RouterLink}
                  color="inherit"
                  sx={{ cursor: 'pointer' }}
                  to={paths.dashboard.menu.prepackEdit(row?.id)}
                  onClick={handleClick}
                >
                  {row?.translations?.ua?.name || row?.translations?.en?.name || ''}
                </Link>
              </Stack>
            </Stack>
          </Stack>
        </TableCell>

        <TableCell align="center">
          <ListItemText
            primary={fDate(row.created, 'DD.MM.YYYY')}
            primaryTypographyProps={{ typography: 'body2', noWrap: true }}
            secondaryTypographyProps={{ mt: 0.5, component: 'span', typography: 'caption' }}
          />
        </TableCell>

        <TableCell key="weight">
          <Label variant="soft" color="info">
            {row?.weight || 0} г
          </Label>
        </TableCell>

        <TableCell>
          <Stack direction="row" alignItems="center">
            <Tooltip title="Редагування" placement="top" arrow>
              <Link
                component={RouterLink}
                sx={{ cursor: 'pointer' }}
                to={paths.dashboard.menu.prepackEdit(row?.id)}
                onClick={handleClick}
              >
                <IconButton>
                  <Iconify icon="solar:pen-bold" />
                </IconButton>
              </Link>
            </Tooltip>

            <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
          </Stack>
        </TableCell>
      </TableRow>
      <CustomPopover
        open={popover.open}
        anchorEl={popover.anchorEl}
        onClose={popover.onClose}
        slotProps={{ arrow: { placement: 'right-top' } }}
      >
        <MenuList>
          <MenuItem
            onClick={() => {
              confirm.onTrue();
              popover.onClose();
            }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" color="error.main" /> Видалити
          </MenuItem>
        </MenuList>
      </CustomPopover>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Ви точно хочете видалити?"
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
