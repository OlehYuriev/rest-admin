import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import ListItemText from '@mui/material/ListItemText';
import { Box, Button, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { Iconify } from 'src/components/iconify';

import { useAuthContext } from 'src/auth/hooks';

import { IntegrationQuickFormPayment } from './integration-quick-form-payment';

// ----------------------------------------------------------------------

export function IntegrationItemPayment() {
  const quickEdit = useBoolean();

  const { user } = useAuthContext();

  return (
    <>
      <IntegrationQuickFormPayment open={quickEdit.value} onClose={quickEdit.onFalse} />
      <Card sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Stack sx={{ p: 3, pb: 2 }}>
          <Avatar
            alt="system.title"
            src="/assets//logo-integration-system/liqPay.png"
            variant="rounded"
            sx={{ width: 48, height: 48, mb: 2 }}
          />

          <ListItemText
            sx={{ mb: 1 }}
            primary="LiqPay"
            secondary="Приймайте платежі, надсилайте виплати та керуйте своїм бізнесом зручно з LiqPay"
            primaryTypographyProps={{ typography: 'subtitle1' }}
            secondaryTypographyProps={{
              mt: 1,
              component: 'span',
              typography: 'caption',
              color: 'text.disabled',
            }}
          />
        </Stack>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Box rowGap={1.5} display="grid" gridTemplateColumns="repeat(2, 1fr)" sx={{ p: 3 }}>
          {[
            {
              label: 'Приймання платежів',
              icon: <Iconify width={16} icon="carbon:skill-level-basic" sx={{ flexShrink: 0 }} />,
            },
            {
              label: 'Швидке зарахування',
              icon: <Iconify width={16} icon="solar:clock-circle-bold" sx={{ flexShrink: 0 }} />,
            },
            {
              label: 'Спрощена активація',
              icon: <Iconify width={16} icon="solar:wad-of-money-bold" sx={{ flexShrink: 0 }} />,
            },
            {
              label: 'Підтримка 24/7/365',
              icon: <Iconify width={16} icon="solar:user-rounded-bold" sx={{ flexShrink: 0 }} />,
            },
          ].map((item) => (
            <Stack
              key={item.label}
              spacing={0.5}
              flexShrink={0}
              direction="row"
              alignItems="center"
              sx={{ color: 'text.disabled', minWidth: 0 }}
            >
              {item.icon}
              <Typography variant="caption" noWrap>
                {item.label}
              </Typography>
            </Stack>
          ))}
        </Box>
        <Divider sx={{ borderStyle: 'dashed' }} />
        <Box sx={{ p: 3, pb: 3, display: 'flex', justifyContent: 'flex-end', gap: 1.5 }}>
          <Button
            variant="contained"
            color="success"
            onClick={quickEdit.onTrue}
            disabled={!user?.synced_with_poster}
          >
            Підключити
          </Button>
        </Box>
      </Card>
    </>
  );
}
