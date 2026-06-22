import type { ICalendarEvent } from 'src/types/reservation';

import { Box, Chip, Paper, Stack, useTheme, ListItemText } from '@mui/material';

import { getCombinedDishes } from 'src/utils/get-combined-dshes';

import { AnimateAvatar } from 'src/components/animate';

import { CalendarDishRow } from './calendar-dish-row';

type Props = {
  currentEvent?: ICalendarEvent;
};

export function CalendarFormPreOrder({ currentEvent }: Props) {
  const themes = useTheme();

  const reservationOrders = currentEvent?.orders || [];

  const groupedOrders = reservationOrders.reduce<
    Record<'PRE_ORDER' | 'ACTIVE', typeof reservationOrders>
  >(
    (acc, order) => {
      const type = order?.transactions[0]?.orderType === 'PRE_ORDER' ? 'PRE_ORDER' : 'ACTIVE';
      acc[type].push(order);
      return acc;
    },
    {
      PRE_ORDER: [],
      ACTIVE: [],
    }
  );

  return (
    <>
      {groupedOrders.PRE_ORDER.length === 0 && groupedOrders.ACTIVE.length === 0 ? (
        <Box component="h1">Немає замовлень</Box>
      ) : (
        (['PRE_ORDER', 'ACTIVE'] as const).map((type) => {
          const orders = groupedOrders[type];

          if (!orders || orders.length === 0) return null;

          const label = type === 'PRE_ORDER' ? 'Попередні замовлення' : 'Активні замовлення';
          const color = type === 'PRE_ORDER' ? 'info' : 'success';

          return (
            <Box key={type}>
              <Chip
                label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>{label}</Box>}
                variant="soft"
                size="medium"
                color={color}
                sx={{ mt: 3 }}
              />

              {orders.map((order, orderIndex) => {
                const receipts = order.orderDishes || [];
                const groupedDishesForReceipts = getCombinedDishes(receipts);

                const status =
                  order?.serving_type === 'immediately-on-the-table'
                    ? 'Одразу на столі'
                    : order?.serving_type === 'upon-request'
                      ? 'За запитом'
                      : 'По готовності';

                const firstUser = order?.receipts[0]?.user;

                return receipts.length > 0 ? (
                  <Paper sx={{ mt: 3 }} key={orderIndex}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      sx={{
                        p: (theme) => theme.spacing(1.5, 2, 1.5, 1.5),
                        '&:not(:last-of-type)': {
                          borderBottom: (theme) =>
                            `dashed 2px ${theme.vars.palette.background.neutral}`,
                        },
                      }}
                    >
                      <AnimateAvatar
                        width={48}
                        sx={{ mr: 2 }}
                        slotProps={{
                          avatar: {
                            src: firstUser?.avatar?.m || '',
                            alt: firstUser?.name || '',
                          },
                          overlay: {
                            border: 1,
                            spacing: 2,
                            color: `conic-gradient(${themes.vars.palette.primary.main}, ${themes.vars.palette.warning.main}, ${themes.vars.palette.primary.main})`,
                          },
                        }}
                      />

                      <ListItemText
                        primary={firstUser?.name || ''}
                        primaryTypographyProps={{ typography: 'body1', fontWeight: 600 }}
                      />

                      <Chip label={status} variant="soft" size="small" color="info" />
                    </Stack>

                    {groupedDishesForReceipts.map((dish) => (
                      <CalendarDishRow dish={dish} key={dish.orderDishId} order={order} />
                    ))}
                  </Paper>
                ) : null;
              })}
            </Box>
          );
        })
      )}
    </>
  );
}
