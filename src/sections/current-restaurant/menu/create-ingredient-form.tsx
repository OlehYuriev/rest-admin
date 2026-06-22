import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { $api } from 'src/utils/axios';
import { handleError } from 'src/utils/errorHandler';

import { toast } from 'src/components/snackbar';
import { Form } from 'src/components/hook-form';

import { NewIngredientValues } from './prepack/utils/utils';
import { MenuPositionCreateIngredient } from './position/menu-position-create-ingredient';
import { NewIngredientSchema, type NewIngredientkSchemaType } from './prepack/utils/scheme';

// ----------------------------------------------------------------------

type Props = {
  open: boolean;
  onClose: () => void;
};

export function CreateIngredientForm({ open, onClose }: Props) {
  const defaultValues = useMemo(() => NewIngredientValues(), []);

  const methods = useForm<NewIngredientkSchemaType>({
    mode: 'all',
    resolver: zodResolver(NewIngredientSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  // ----------------------------------------------------------------------

  const onSubmit = handleSubmit(async (data) => {
    const filteredData = data.createIngredient.map(({ weight, ...rest }) => rest);
    console.log(filteredData);
    try {
      await $api.post('/admin/ingredients', filteredData);

      onClose();

      toast.success('Збережено успішно');
    } catch (error) {
      handleError(error);
      console.log(error);
    }
  });

  // ----------------------------------------------------------------------

  return (
    <Dialog
      fullWidth
      maxWidth={false}
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { maxWidth: 1400 } }}
    >
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle>Створити інгредієнт</DialogTitle>

        <DialogContent>
          <MenuPositionCreateIngredient />
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={onClose}>
            Назад
          </Button>

          <LoadingButton type="submit" loading={isSubmitting} variant="contained">
            Зберегти
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
