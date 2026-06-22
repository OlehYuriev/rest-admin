import { useFieldArray, useFormContext } from 'react-hook-form';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { CardHeader } from '@mui/material';

import { Iconify } from 'src/components/iconify';

import { MenuPositionWeightsItem } from './menu-position-weights-item';

type FormValues = {
  weights: { value: string }[];
};
export function MenuPositionWeights() {
  const { control } = useFormContext<FormValues>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'weights',
  });

  const handleAdd = () => {
    append({ value: '0' });
  };
  const handleRemove = (index: number) => {
    remove(index);
  };

  return (
    <>
      <CardHeader title="Детальна вага" sx={{ p: 0 }} />
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Stack
          sx={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            columnGap: 1,
            rowGap: 4,
          }}
        >
          {fields.map((item, index) => (
            <MenuPositionWeightsItem key={item.id} index={index} handleRemove={handleRemove} />
          ))}
        </Stack>

        <Stack
          spacing={3}
          direction={{ xs: 'column', md: 'row' }}
          alignItems={{ xs: 'flex-start' }}
        >
          <Button
            color="primary"
            startIcon={<Iconify icon="mingcute:add-line" />}
            onClick={handleAdd}
            sx={{ flexShrink: 0, '& .MuiButton-startIcon': { mr: 0 } }}
            disabled={fields.length >= 5}
          />
        </Stack>
      </Box>
    </>
  );
}
