import { z as zod } from 'zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import { useBoolean } from 'src/hooks/use-boolean';

import { Iconify } from 'src/components/iconify';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

import { signInWithPassword } from 'src/auth/context/jwt';

import { useAuthContext } from '../../hooks';
import { FormHead } from '../../components/form-head';

// ----------------------------------------------------------------------

export type SignInSchemaType = zod.infer<typeof SignInSchema>;

export const SignInSchema = zod.object({
  email: zod
    .string()
    .trim()
    .min(1, { message: "Email обов'язковий" })
    .email({ message: 'Електронна адреса має бути дійсною!' }),
  password: schemaHelper.password().trim(),
});

// ----------------------------------------------------------------------

export function JwtSignInView() {
  const { checkUserSession } = useAuthContext();

  const [errorMsg, setErrorMsg] = useState('');

  const password = useBoolean();

  const defaultValues = {
    email: '',
    password: '',
  };
  const errorMessages: {
    [key: string]: string;
  } = {
    'Request failed with status code 401': 'Невірний email або пароль',
  };

  const getErrorMessage = (error: string | { message: string }) => {
    if (typeof error === 'string') {
      return errorMessages[error] || 'Невідома помилка';
    }
    return errorMessages[error.message] || 'Невідома помилка';
  };
  const methods = useForm<SignInSchemaType>({
    resolver: zodResolver(SignInSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await signInWithPassword({ email: data.email, password: data.password });
      await checkUserSession?.();
    } catch (error) {
      setErrorMsg(getErrorMessage(error));
    }
  });

  const renderForm = (
    <Box gap={3} display="flex" flexDirection="column">
      <Field.Text name="email" label="Email" InputLabelProps={{ shrink: true }} />
      <Box gap={1.5} display="flex" flexDirection="column">
        <Field.Text
          name="password"
          label="Пароль"
          type={password.value ? 'text' : 'password'}
          autoComplete="email"
          InputLabelProps={{ shrink: true }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={password.onToggle} edge="end">
                  <Iconify icon={password.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <LoadingButton
        fullWidth
        color="inherit"
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting}
        loadingIndicator="Увійти..."
      >
        Увійти
      </LoadingButton>
    </Box>
  );

  return (
    <>
      <FormHead title="Увійдіть у свій акаунт" sx={{ textAlign: { xs: 'center', md: 'left' } }} />

      {!!errorMsg && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {errorMsg}
        </Alert>
      )}
      <Form methods={methods} onSubmit={onSubmit}>
        {renderForm}
      </Form>
    </>
  );
}
