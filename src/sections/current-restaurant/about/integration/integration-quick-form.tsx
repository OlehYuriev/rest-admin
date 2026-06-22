import type { IIntegrationSystem } from 'src/types/integration-system';

import { z as zod } from 'zod';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import { Typography } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';

// ----------------------------------------------------------------------

export type IntegrationQuickEditSchemaType = zod.infer<typeof IntegrationQuickEditSchema>;

export const IntegrationQuickEditSchema = zod.object({
  token: zod.string().min(1, { message: 'Введіть токен' }),
  restaurantName: zod.string().min(1, { message: 'Введіть назву ресторану' }),
});

// ----------------------------------------------------------------------

type Props = {
  open: boolean;
  onClose: () => void;
  system: IIntegrationSystem;
};

export function IntegrationQuickForm({ system, open, onClose }: Props) {
  const { checkUserSession } = useAuthContext();
  const defaultValues = useMemo(
    () => ({
      token: '',
      restaurantName: '',
    }),
    []
  );

  const methods = useForm<IntegrationQuickEditSchemaType>({
    mode: 'all',
    resolver: zodResolver(IntegrationQuickEditSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await system.connect(data.token.trim(), data.restaurantName.trim());
      await checkUserSession?.();
      toast.success('Заклад підключений до Poster');
      reset();
      onClose();
    } catch (error) {
      console.log(error);
    }
  });

  return (
    <Dialog
      fullWidth
      maxWidth={false}
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { maxWidth: 720 } }}
    >
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle>Інтеграція з Poster</DialogTitle>

        <DialogContent>
          <Field.Text name="restaurantName" label="Назва Ресторану" sx={{ mt: 1 }} />
          <Field.Text name="token" label="Введіть токен" sx={{ mt: 2 }} />
        </DialogContent>

        <DialogActions>
          <Button variant="outlined" onClick={onClose}>
            Назад
          </Button>

          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            Підключити
          </LoadingButton>
          <Typography />
        </DialogActions>
      </Form>
    </Dialog>
  );
}
