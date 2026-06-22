import type { TOrderDishes } from 'src/types/orderDishes';

import React from 'react';

import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Collapse from '@mui/material/Collapse';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { Table, TableBody } from '@mui/material';

import { addComma } from 'src/utils/format-number';
import { getCombinedDishes } from 'src/utils/get-combined-dshes';

import { TableHeadCustom } from 'src/components/table';

import { ReceiptTableModifiers } from './receipt-table-modifiers';
import { TABLE_HEAD_POSITIONS_RECEIPT } from './constants/constants';

// ----------------------------------------------------------------------

type Props = {
  dishes: TOrderDishes[] | undefined;
  collapse: boolean;
};

export function ReceiptTableDishes({ dishes, collapse }: Props) {
  const combinedDishes = getCombinedDishes(dishes);

  return (
    <TableRow>
      <TableCell sx={{ p: 0, border: 'none' }} colSpan={15}>
        <Collapse
          in={collapse}
          timeout="auto"
          unmountOnExit
          sx={{ bgcolor: 'background.neutral', width: '100%', display: 'block' }}
        >
          <Paper sx={{ m: 1.5 }}>
            <Table sx={{ minWidth: 1100 }} size="small">
              <TableHeadCustom
                headLabel={TABLE_HEAD_POSITIONS_RECEIPT}
                checkboxProps={false}
                sx={{ backgroundColor: 'transparent', borderBottom: '1px solid #e0e0e0' }}
              />
              <TableBody>
                {combinedDishes &&
                  combinedDishes.map((item) => (
                    <React.Fragment key={item?.orderDishId}>
                      <TableRow
                        sx={{
                          '& td': {
                            ...(item?.modifiers && {
                              borderBottom: 'none',
                            }),
                          },
                        }}
                      >
                        <TableCell>
                          <Stack spacing={2} direction="row" alignItems="center">
                            <Avatar
                              src={item?.dish?.dish_images[0]?.image.m || ''}
                              variant="rounded"
                              sx={{ width: 48, height: 48 }}
                            />

                            <Stack
                              sx={{
                                typography: 'body2',
                                flex: '1 1 auto',
                                alignItems: 'flex-start',
                              }}
                            >
                              {item?.dish?.translations?.[0]?.name || ''}
                            </Stack>
                          </Stack>
                        </TableCell>

                        <TableCell>
                          {item?.dish_weight !== 0
                            ? `${item?.dish_weight} гр`
                            : `×${item?.quantity || 0}`}
                        </TableCell>
                        <TableCell>{addComma(item?.dish?.price) ?? 0} грн</TableCell>
                        <TableCell>
                          {item?.price
                            ? addComma(item?.price)
                            : item.priceAll === 0
                              ? '0'
                              : addComma(item.priceAll)}
                          грн
                        </TableCell>
                      </TableRow>
                      {item?.modifiers?.map((m, index) => (
                        <ReceiptTableModifiers key={m.id} modifier={m} index={index} item={item} />
                      ))}
                    </React.Fragment>
                  ))}
              </TableBody>
            </Table>
          </Paper>
        </Collapse>
      </TableCell>
    </TableRow>
  );
}
