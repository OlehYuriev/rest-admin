import type { TPayment } from 'src/types/payments';

import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import Button from '@mui/material/Button';
import { Typography } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { useBoolean } from 'src/hooks/use-boolean';

import { handleError } from 'src/utils/errorHandler';

import { createLiqPay, updateLiqPay, deleteLiqPay } from 'src/api/payment';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { LoadingScreen } from 'src/components/loading-screen';

// ----------------------------------------------------------------------

export type IntegrationQuickEditSchemaType = zod.infer<typeof IntegrationQuickEditSchema>;

export const IntegrationQuickEditSchema = zod.object({
  publicKey: zod.string().trim().min(1, { message: 'Введіть publicKey' }),
  privateKey: zod.string().trim().min(1, { message: 'Введіть privateKey' }),
});

// ----------------------------------------------------------------------

type Props = {
  data: TPayment | undefined;
  onClose: () => void;
  isLoading: boolean;
  isButtonBack?: boolean;
  businessType: 'ТОВ' | 'ФОП';
};

export function IntegrationQuickFormPaymentItem({
  data,
  onClose,
  isLoading,
  isButtonBack = false,
  businessType,
}: Props) {
  const [siLoadingButton, setIsLoadingButton] = useState(false);

  const confirm = useBoolean();

  const defaultValues = useMemo(
    () => ({
      publicKey: data?.credentials?.publicKey ?? '',
      privateKey: data?.credentials?.privateKey ?? '',
    }),
    [data]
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

  useEffect(() => {
    if (data) {
      reset({
        publicKey: data?.credentials?.publicKey ?? '',
        privateKey: data?.credentials?.privateKey ?? '',
      });
    } else {
      reset({
        publicKey: '',
        privateKey: '',
      });
    }
  }, [data, reset]);

  const onSubmit = handleSubmit(async (dataInfo) => {
    try {
      if (data?.id) {
        await updateLiqPay(data.id, { ...dataInfo, type: businessType });
      } else {
        await createLiqPay({ ...dataInfo, paymentProviderId: 'liqpay', type: businessType });
      }

      toast.success('Токен LiqPay успішно підключено.');
      reset();
      onClose();
    } catch (error) {
      console.log(error);
      handleError(error);
    } finally {
      setIsLoadingButton(false);
    }
  });

  const handleDelete = async () => {
    try {
      if (!data?.id) return;
      setIsLoadingButton(true);
      await deleteLiqPay(data?.id);
      confirm.onFalse();
      reset();
      onClose();
      toast.success('Платіжну систему успішно відключено');
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingButton(false);
    }
  };

  return (
    <>
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle>Введіть токени {businessType}</DialogTitle>

        <DialogContent>
          {isLoading ? (
            <LoadingScreen />
          ) : (
            <>
              <Field.Text name="publicKey" label="Введіть publicKey" sx={{ mt: 1 }} />
              <Field.Text name="privateKey" label="Введіть privateKey" sx={{ mt: 2 }} />
            </>
          )}
        </DialogContent>

        <DialogActions>
          {isButtonBack && (
            <Button variant="outlined" onClick={onClose}>
              Назад
            </Button>
          )}

          <Button type="button" color="error" onClick={confirm.onTrue} disabled={!data?.id}>
            Видалити токен
          </Button>
          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            Підключити
          </LoadingButton>
          <Typography />
        </DialogActions>
      </Form>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Ви точно хочете відключитись?"
        action={
          <LoadingButton
            type="submit"
            color="error"
            onClick={handleDelete}
            loading={siLoadingButton}
          >
            Видалити токен
          </LoadingButton>
        }
      />
    </>
  );
}
