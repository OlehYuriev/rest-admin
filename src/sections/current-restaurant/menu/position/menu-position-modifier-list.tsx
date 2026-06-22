import type { IMenuPositionItem } from 'src/types/menu-position';
import type { TModifiers, TModifierGroups } from 'src/types/modifier';

import { Grid, Stack, CardHeader, Typography } from '@mui/material';

import { addComma } from 'src/utils/format-number';

type Props = {
  currentData: IMenuPositionItem | null | undefined;
};
export function MenuPositionModifierList({ currentData }: Props) {
  return (
    <>
      <CardHeader title="Модифікатори:" sx={{ p: 0 }} />
      {currentData &&
        currentData?.modifier_groups.map((item: TModifierGroups) => (
          <Stack spacing={1} key={item.id}>
            <Typography variant="subtitle2">{item.name}:</Typography>
            {item.modifiers.map((modifier: TModifiers) => (
              <Grid container spacing={3}>
                <Grid item xs={1}>
                  <Typography variant="body2">{modifier.name}</Typography>
                </Grid>
                <Grid item xs={0.2}>
                  -
                </Grid>
                <Grid item xs={1}>
                  <Typography variant="body2">
                    {modifier?.price ? addComma(modifier?.price) : '0'}грн
                  </Typography>
                </Grid>
              </Grid>
            ))}
          </Stack>
        ))}
    </>
  );
}
