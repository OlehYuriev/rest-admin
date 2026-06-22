import type { GroupedItem } from 'src/utils/group-items';
import type { TOrderDishes } from 'src/types/orderDishes';
import type { TModifierOorderDishes } from 'src/types/modifier';

import { Box } from '@mui/material';
import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

import { addComma } from 'src/utils/format-number';

import { dashedLineAfter } from 'src/theme/styles';

// ----------------------------------------------------------------------

type Props = {
  modifier: TModifierOorderDishes;
  index: number;
  item: GroupedItem<TOrderDishes>;
};

export function ReceiptTableModifiers({ modifier, index, item }: Props) {
  const sum = modifier.price * modifier.quantity;
  const isLast = index === (item.modifiers?.length ?? 0) - 1;

  return (
    <TableRow
      key={modifier.id}
      sx={{
        '& td': {
          ...(!isLast && {
            borderBottom: 'none',
          }),
        },
      }}
    >
      <TableCell>
        <Stack spacing={2} direction="row" alignItems="center">
          <Box sx={{ width: 48 }} />
          <Stack
            sx={{
              typography: 'body2',
              flex: '1 1 auto',
              alignItems: 'flex-start',
            }}
          >
            <Box sx={dashedLineAfter}>{modifier.modifier_name || ''}</Box>
          </Stack>
        </Stack>
      </TableCell>

      <TableCell>
        {' '}
        <Box sx={dashedLineAfter}>x{modifier?.quantity} </Box>
      </TableCell>
      <TableCell>
        <Box sx={dashedLineAfter}>{addComma(modifier?.price) ?? 0} грн</Box>
      </TableCell>
      <TableCell>
        <Box sx={dashedLineAfter}>{addComma(sum) ?? 0} грн</Box>
      </TableCell>
    </TableRow>
  );
}
