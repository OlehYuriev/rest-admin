import type { UseTableReturn } from 'src/components/table';
import type { FieldValues, DefaultValues } from 'react-hook-form';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import { MenuItem } from '@mui/material';
import Button from '@mui/material/Button';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { handleError } from 'src/utils/errorHandler';

import { Form, Field } from 'src/components/hook-form';

type Option = {
  id: string;
  value: string;
};

type GenericQuickEditDialogProps<T> = {
  title: string;
  fieldName: keyof T & string;
  options: Option[];
  defaultValues: DefaultValues<T>;
  resolver: any;
  onSubmitHandler: (data: T) => Promise<void>;

  onClose: () => void;
  fetchData: () => Promise<void>;
  table: UseTableReturn;
  dataInPage: number;
  dataFilteredLength: number;
};

export function GenericQuickEditDialog<T extends FieldValues>({
  title,
  fieldName,
  options,
  defaultValues,
  resolver,
  onSubmitHandler,
  onClose,
  fetchData,
  table,
  dataInPage,
  dataFilteredLength,
}: GenericQuickEditDialogProps<T>): JSX.Element {
  const methods = useForm<T>({
    mode: 'all',
    resolver: zodResolver(resolver),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await onSubmitHandler(data);
      await fetchData();

      table.onUpdatePageDeleteRows({
        totalRowsInPage: dataInPage,
        totalRowsFiltered: dataFilteredLength,
      });

      onClose();
    } catch (e) {
      console.error(e);
      handleError(e);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <DialogTitle>{title}</DialogTitle>

      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', mt: 1 }}>
          <Field.Select name={fieldName} label="Оберіть опцію">
            {options?.map((option) => (
              <MenuItem key={option.id} value={option.id}>
                {option.value}
              </MenuItem>
            ))}
          </Field.Select>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" onClick={onClose}>
          Назад
        </Button>

        <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
          Зберегти
        </LoadingButton>
      </DialogActions>
    </Form>
  );
}
