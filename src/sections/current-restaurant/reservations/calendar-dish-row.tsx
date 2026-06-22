import type { TOrder } from 'src/types/order';
import type { GroupedItem } from 'src/utils/group-items';
import type { TOrderDishes } from 'src/types/orderDishes';

import { Box, Chip, Grid, Link, Avatar, ListItemText } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { addComma } from 'src/utils/format-number';

import { DiscountIcon } from 'src/assets/icons';
import { dashedLineAfter } from 'src/theme/styles';

type Props = {
  dish: GroupedItem<TOrderDishes>;
  order: TOrder;
};
export function CalendarDishRow({ dish, order }: Props) {
  const router = useRouter();
  return (
    <>
      <Grid
        container
        alignItems="center"
        spacing={2}
        sx={{
          p: (theme) => theme.spacing(1.5, 2),
        }}
      >
        <Grid item xs={1.2} md={1}>
          <Avatar
            src={dish?.dish?.dish_images[0]?.image.m || ''}
            variant="rounded"
            sx={{ width: 48, height: 48 }}
          />
        </Grid>

        <Grid item xs={4.8} md={5}>
          <ListItemText
            primary={
              <Link
                color="inherit"
                sx={{ cursor: 'pointer' }}
                onClick={() => router.push(paths.dashboard.menu.positionEdit(dish?.dish?.id))}
              >
                {dish?.dish?.translations?.[0]?.name || ''}
              </Link>
            }
            primaryTypographyProps={{ typography: 'body2' }}
            secondaryTypographyProps={{
              component: 'span',
              color: 'text.disabled',
              mt: 0.5,
            }}
          />
        </Grid>

        <Grid item xs={2}>
          <Chip
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <DiscountIcon sx={{ width: 14, height: 12 }} />
                <Box component="span" sx={{ typography: 'body2' }}>
                  {order?.status === 'FINISHED' ? 100 : 0}%
                </Box>
              </Box>
            }
            variant="soft"
            size="small"
            color={order?.status === 'FINISHED' ? 'success' : 'error'}
          />
        </Grid>

        <Grid item xs={2}>
          <Box>
            {dish?.dish_weight !== 0 ? `${dish?.dish_weight} гр` : `×${dish?.quantity || 0}`}
          </Box>
        </Grid>

        <Grid item xs={3} md={2} sx={{ textAlign: 'right' }}>
          {dish?.price
            ? addComma(dish?.price)
            : dish.priceAll === 0
              ? '0'
              : addComma(dish.priceAll)}
          грн
        </Grid>
      </Grid>
      {dish?.modifiers &&
        dish?.modifiers.map((modifier) => {
          const sumModifier = modifier.price * modifier.quantity;
          return (
            <Grid
              container
              alignItems="center"
              spacing={2}
              sx={{
                p: (theme) => theme.spacing(1.5, 2),
              }}
              key={modifier.id}
            >
              <Grid item xs={1.2} md={1}>
                <Box sx={{ width: 48 }} />
              </Grid>
              <Grid item xs={4.8} md={6}>
                <ListItemText
                  primary={<Box sx={dashedLineAfter}>{modifier?.modifier_name || ''}</Box>}
                  primaryTypographyProps={{ typography: 'body2' }}
                  secondaryTypographyProps={{
                    component: 'span',
                    color: 'text.disabled',
                    mt: 0.5,
                  }}
                />
              </Grid>

              <Grid item xs={2} sx={dashedLineAfter} />

              <Grid item xs={1}>
                ×{modifier?.quantity || 0}
              </Grid>

              <Grid item xs={3} md={2} sx={{ textAlign: 'right' }}>
                {addComma(sumModifier) || 0} грн
              </Grid>
            </Grid>
          );
        })}
    </>
  );
}
