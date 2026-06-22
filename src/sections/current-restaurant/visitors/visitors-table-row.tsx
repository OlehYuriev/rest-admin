import type { TVisitorsItem } from 'src/types/visitors';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

// ----------------------------------------------------------------------

type Props = {
  row: TVisitorsItem;
  onEditRow: () => void;
};

export function VisitorsTableRow({ row, onEditRow }: Props) {
  return (
    <TableRow hover tabIndex={-1}>
      <TableCell>
        <Stack spacing={2} direction="row" alignItems="center">
          <Avatar alt={row?.name || ''} src={row?.avatar?.m || ''} />
          <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
            <Link color="inherit" sx={{ cursor: 'pointer' }}>
              {row.name}
            </Link>
          </Stack>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row?.phone || ''}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row?.receipts_count || 0}</TableCell>

      {/*     <TableCell>
        <Stack direction="row" alignItems="center">
          <IconButton color="default" onClick={onEditRow}>
            <Iconify icon="mdi:arrow-top-right" />
          </IconButton>
        </Stack>
      </TableCell> */}
    </TableRow>
  );
}
