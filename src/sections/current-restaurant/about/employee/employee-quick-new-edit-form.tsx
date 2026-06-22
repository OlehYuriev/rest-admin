import type { IEmployeeItem } from 'src/types/employee';

import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import { MenuItem } from '@mui/material';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { handleError } from 'src/utils/errorHandler';

import { MAX_FILE_SIZE } from 'src/constants';
import { updateEmployee } from 'src/api/employees';

import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { UploadHelperText } from 'src/components/upload';

import { getEmployeeValues } from './utils/utils';
import { _position } from './constants/constants';
import { EmployeeQuickEditSchema } from './utils/scheme';

import type { EmployeeQuickEditSchemaType } from './utils/scheme';

type Props = {
  open: boolean;
  onClose: () => void;
  currentUser?: IEmployeeItem;
  fetchData: () => Promise<void>;
};

export function EmployeeQuickNewEditForm({ currentUser, open, onClose, fetchData }: Props) {
  const defaultValues = useMemo(() => getEmployeeValues(currentUser), [currentUser]);

  const methods = useForm<EmployeeQuickEditSchemaType>({
    mode: 'all',
    resolver: zodResolver(EmployeeQuickEditSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = methods;
  const values = watch('status');

  const onSubmit = handleSubmit(async (data) => {
    const employeeInfo: {
      name: string;
      phone: string;
      status: 'active' | 'blocked';
      avatar?: File;
      isDefaultForPoster: boolean;
    } = {
      name: data.name,
      phone: data.phone,
      status: data.status ? 'blocked' : 'active',
      isDefaultForPoster: data.isDefaultForPoster,
    };

    if (data.avatar instanceof File) {
      employeeInfo.avatar = data.avatar;
    }

    try {
      if (!currentUser) return;
      await updateEmployee(currentUser?.id, employeeInfo);
      await fetchData();
      toast.success('Оновлено успішно');
      onClose();
    } catch (e) {
      console.error(e);
      handleError(e);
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
        <DialogTitle>
          {' '}
          {currentUser ? 'Редагування співробітника' : 'Додати нового співробітника'}
        </DialogTitle>

        <DialogContent>
          {currentUser && (
            <Label color={!values ? 'success' : 'error'}>
              {values ? 'Заблокований' : 'Активний'}
            </Label>
          )}

          <Box
            rowGap={3}
            columnGap={2}
            display="grid"
            gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}
            sx={{ mt: 1 }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center' }}>
              <Field.UploadAvatar
                name="avatar"
                maxSize={MAX_FILE_SIZE}
                helperText={
                  <UploadHelperText formats="*.jpeg, *.jpg, *.png, *.webp" ratio="квадрат 1:1" />
                }
              />
              <Field.Switch name="status" labelPlacement="end" label="Заблокувати акаунт" />
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Field.Select name="externalRoleName" label="Посада" disabled>
                {_position.map((status) => (
                  <MenuItem key={status.label} value={status.label}>
                    {status.label}
                  </MenuItem>
                ))}
              </Field.Select>
              <Field.Text name="name" label="ПІБ" disabled />

              <Field.Phone name="phone" label="Телефон співробітника" country="UA" disabled />
              <Field.Checkbox name="isDefaultForPoster" label="Прийом попереднього замовлення" />
              {/*     <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Typography>Фінансові налаштування</Typography>

                <CardNumberField name="card" label="Номер карти для чайових" />
              </Box> */}
            </Box>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button variant="outlined" onClick={onClose}>
            Назад
          </Button>

          <LoadingButton
            type="submit"
            variant="contained"
            loading={isSubmitting}
            aria-hidden="false"
          >
            Зберегти
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
