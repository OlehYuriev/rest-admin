import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { LoadingButton } from '@mui/lab';

import { paths } from 'src/routes/paths';

import { handleError } from 'src/utils/errorHandler';

import { DashboardContent } from 'src/layouts/dashboard';
import { updateProfile, uploadProfileImage } from 'src/api/profile';

import { toast } from 'src/components/snackbar';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { useAuthContext } from 'src/auth/hooks';

import { NewProfileSchema } from '../utils.ts/scheme';
import { ProfileEditForm } from '../profile-edit-form';

import type { NewProfileSchemaType } from '../utils.ts/scheme';

// ----------------------------------------------------------------------

export function ProfileView() {
  const { user, checkUserSession } = useAuthContext();
  const defaultValues = useMemo(
    () => ({
      avatar: user?.image?.m || '',
      name: user?.name || '',
      phone: user?.phone || '',
      email: user?.email || '',
    }),
    [user]
  );

  const methods = useForm<NewProfileSchemaType>({
    mode: 'onSubmit',
    resolver: zodResolver(NewProfileSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    const infoAdmin = {
      name: data.name,
      email: data.email,
      phone: data.phone,
    };
    try {
      await updateProfile(infoAdmin);
      if (data.avatar instanceof File) {
        await uploadProfileImage(data.avatar);
      }
      await checkUserSession?.();
      toast.success('Збереження успішно');
    } catch (error) {
      handleError(error);
      console.error(error);
    }
  });
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Редагування профілю"
        links={[{ name: 'Головна', href: paths.dashboard.root }, { name: 'Редагування профілю' }]}
        action={
          <LoadingButton
            type="submit"
            variant="contained"
            loading={isSubmitting}
            onClick={onSubmit}
          >
            Зберегти
          </LoadingButton>
        }
      />

      <ProfileEditForm methods={methods} onSubmit={onSubmit} />
    </DashboardContent>
  );
}
