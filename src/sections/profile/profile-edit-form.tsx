import type { UseFormReturn } from 'react-hook-form';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { Stack } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';

import { MAX_FILE_SIZE } from 'src/constants';

import { Form, Field } from 'src/components/hook-form';
import { UploadHelperText } from 'src/components/upload';

import { ProfileEditFormPasswords } from './profile-edit-form-passwords';

import type { NewProfileSchemaType } from './utils.ts/scheme';

type Prop = {
  methods: UseFormReturn<NewProfileSchemaType>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
};
export function ProfileEditForm({ methods, onSubmit }: Prop) {
  return (
    <Grid container spacing={3}>
      <Grid xs={12} md={4}>
        <Form methods={methods} onSubmit={onSubmit}>
          <Card sx={{ pt: 10, pb: 5, px: 3 }}>
            <Box sx={{ mb: 5 }}>
              <Field.UploadAvatar
                name="avatar"
                maxSize={MAX_FILE_SIZE}
                accept={{ 'image/png': [], 'image/jpeg': [], 'image/jpg': [] }}
                helperText={<UploadHelperText formats="*.jpeg, *.jpg, *.png" ratio="квадрат 1:1" />}
              />
            </Box>
          </Card>
        </Form>
      </Grid>

      <Grid xs={12} md={8}>
        <Card sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Form methods={methods} onSubmit={onSubmit}>
            <Stack gap={3}>
              <Box
                rowGap={3}
                columnGap={2}
                display="grid"
                gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}
              >
                <Field.Text name="name" label="ПІБ" />

                <Field.Text name="email" label="Пошта" />
              </Box>
              <Field.Phone name="phone" label="Телефон" country="UA" />
            </Stack>
          </Form>
        </Card>
        <Card sx={{ p: 3, mt: 3 }}>
          <ProfileEditFormPasswords />
        </Card>
      </Grid>
    </Grid>
  );
}
