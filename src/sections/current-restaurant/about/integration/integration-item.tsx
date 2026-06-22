import type { IIntegrationSystem } from 'src/types/integration-system';

import { useState } from 'react';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import { LoadingButton } from '@mui/lab';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import ListItemText from '@mui/material/ListItemText';
import { Box, Button, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';

import { useAuthContext } from 'src/auth/hooks';

import { IntegrationQuickForm } from './integration-quick-form';

// ----------------------------------------------------------------------

type Props = {
  system: IIntegrationSystem;
};

export function IntegrationItem({ system }: Props) {
  const quickEdit = useBoolean();
  const confirm = useBoolean();
  const [siLoadingButton, setIsLoadingButton] = useState(false);
  const { user, checkUserSession } = useAuthContext();

  const handleDelete = async () => {
    try {
      setIsLoadingButton(true);
      await system.disConnect();
      await checkUserSession?.();
      confirm.onFalse();

      toast.success('Аккаунт відключено');
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingButton(false);
    }
  };
  return (
    <>
      <IntegrationQuickForm system={system} open={quickEdit.value} onClose={quickEdit.onFalse} />
      <Card sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Stack sx={{ p: 3, pb: 2 }}>
          <Avatar
            alt={system.title}
            src={system.logo}
            variant="rounded"
            sx={{ width: 48, height: 48, mb: 2 }}
          />

          <ListItemText
            sx={{ mb: 1 }}
            primary={system.title}
            secondary={system.content}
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
              label: system.info[0],
              icon: <Iconify width={16} icon="carbon:skill-level-basic" sx={{ flexShrink: 0 }} />,
            },
            {
              label: system.info[1],
              icon: <Iconify width={16} icon="solar:clock-circle-bold" sx={{ flexShrink: 0 }} />,
            },
            {
              label: system.info[2],
              icon: <Iconify width={16} icon="solar:wad-of-money-bold" sx={{ flexShrink: 0 }} />,
            },
            {
              label: system.info[3],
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
            type="submit"
            color="error"
            onClick={confirm.onTrue}
            disabled={!user?.synced_with_poster}
          >
            Відключити
          </Button>
          <Button
            variant="contained"
            color="success"
            onClick={quickEdit.onTrue}
            disabled={user?.synced_with_poster}
          >
            Підключити
          </Button>
        </Box>
      </Card>
      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Ви точно хочете відключитись?"
        content={
          <>
            <Typography variant="body2">Якщо ви відключитесь:</Typography>
            <Stack>1. Підключити цей аккаунт буде неможливо;</Stack>
            <Stack>2. Доведеться створювати новий аккаунт;</Stack>
          </>
        }
        action={
          <LoadingButton
            type="submit"
            color="error"
            onClick={handleDelete}
            loading={siLoadingButton}
            disabled={!user?.synced_with_poster}
          >
            Відключити
          </LoadingButton>
        }
      />
    </>
  );
}
