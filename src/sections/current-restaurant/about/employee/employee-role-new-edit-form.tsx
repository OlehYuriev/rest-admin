import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import { MenuItem } from '@mui/material';

import { Field } from 'src/components/hook-form';

// ----------------------------------------------------------------------

const _status = [
  { value: 'active', label: 'Активна' },
  { value: 'blocked', label: 'Заблокована' },
];

export function EmployeeRoleNewEditForm() {
  /*   const { watch } = useFormContext();

  const isCard = watch('isCard');
 */
  const renderDetails = (
    <Card>
      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="role" label="Назва посади" disabled />

        <Field.Select name="position_status" label="Статус">
          {_status.map((status) => (
            <MenuItem key={status.value} value={status.value}>
              {status.label}
            </MenuItem>
          ))}
        </Field.Select>
        {/* 
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Stack>
            <Typography variant="subtitle1">Отримувати чайові на цю посаду</Typography>
            <Typography variant="body2" color="text.secondary">
              Якщо ви увімкнете, то у гостя зʼявиться можливість залишати чайові
            </Typography>
          </Stack>
          <Field.Switch name="isCard" label="Увімкнути" />
        </Box> */}

        {/*    {isCard && <CardNumberField name="card" label="Картка для чайових" shrink />} */}
      </Stack>
    </Card>
  );

  return (
    <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
      {renderDetails}
    </Stack>
  );
}
