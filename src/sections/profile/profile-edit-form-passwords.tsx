import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import { LoadingButton } from '@mui/lab';
import Typography from '@mui/material/Typography';
import { Stack, IconButton, InputAdornment } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { handleError } from 'src/utils/errorHandler';

import { updateProfilePassword } from 'src/api/profile';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';

import { NewProfilePasswordsSchema } from './utils.ts/scheme';

import type { NewProfilePasswordsSchemaType } from './utils.ts/scheme';

export function ProfileEditFormPasswords() {
  const old_password = useBoolean();
  const new_password = useBoolean();
  const confirm_password = useBoolean();

  const defaultValues = useMemo(
    () => ({
      old_password: '',
      new_password: '',
      confirm_new_password: '',
    }),
    []
  );

  const methodsPassword = useForm<NewProfilePasswordsSchemaType>({
    mode: 'onSubmit',
    resolver: zodResolver(NewProfilePasswordsSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methodsPassword;

  const onSubmitPassword = handleSubmit(async (data: NewProfilePasswordsSchemaType) => {
    const password = {
      old_password: data.old_password.trim(),
      new_password: data.new_password.trim(),
    };
    try {
      await updateProfilePassword(password);
      toast.success('Збереження успішно');
    } catch (error) {
      handleError(error);
      console.error(error);
    }
  });
  return (
    <Form methods={methodsPassword} onSubmit={onSubmitPassword}>
      <Box rowGap={3} display="flex" flexDirection="column">
        <Field.Text
          name="old_password"
          label="Старий пароль"
          type={old_password.value ? 'text' : 'password'}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={old_password.onToggle} edge="end">
                  <Iconify icon={old_password.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />{' '}
        <Stack spacing={1.5}>
          <Field.Text
            name="new_password"
            label="Новий пароль"
            type={new_password.value ? 'text' : 'password'}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={new_password.onToggle} edge="end">
                    <Iconify
                      icon={new_password.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'}
                    />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <Typography
            component="span"
            fontSize={12}
            color="text.secondary"
            sx={{ display: 'flex', gap: '2px' }}
          >
            <Iconify icon="mingcute:warning-fill" width={16} />
            Повинно бути не менше 9 символів
          </Typography>
        </Stack>
        <Field.Text
          name="confirm_new_password"
          label="Підтвердіть новий пароль"
          type={confirm_password.value ? 'text' : 'password'}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={confirm_password.onToggle} edge="end">
                  <Iconify
                    icon={confirm_password.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'}
                  />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <LoadingButton
          type="submit"
          variant="contained"
          loading={isSubmitting}
          sx={{ alignSelf: 'flex-end' }}
        >
          Змінити пароль
        </LoadingButton>
      </Box>
    </Form>
  );
}
