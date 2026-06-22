import { Stack, Button } from '@mui/material';

import { limitToNumericInput } from 'src/utils/format-number';

import { Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';

type Props = {
  index: number;
  handleRemove: (index: number) => void;
};
export function MenuPositionWeightsItem({ index, handleRemove }: Props) {
  return (
    <Stack alignItems="flex-start" spacing={1.5}>
      <Stack
        direction="row"
        alignItems="flex-start"
        spacing={2}
        sx={{
          width: 1,
        }}
      >
        <Field.Text
          size="small"
          name={`weights.${index}.value`}
          placeholder="0.00"
          onInput={(e) => limitToNumericInput(e, 4, true)}
          sx={{ maxWidth: 96 }}
        />

        <Button
          size="small"
          color="error"
          startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
          onClick={() => handleRemove(index)}
          sx={{ minWidth: 'auto', mt: 0.5, '& .MuiButton-startIcon': { mr: 0 } }}
        />
      </Stack>
    </Stack>
  );
}
