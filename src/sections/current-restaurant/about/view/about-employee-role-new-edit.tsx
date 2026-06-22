import type { IEmployeeRole } from 'src/types/employee';

import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import { LoadingButton } from '@mui/lab';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useScrollLocation } from 'src/hooks/use-scroll-location';

import { updateEmployeesRole } from 'src/api/employees';
import { DashboardContent } from 'src/layouts/dashboard';

import { toast } from 'src/components/snackbar';
import { Form } from 'src/components/hook-form';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { NewEditEmployeeRoleSchema } from '../employee/utils/scheme';
import { EmployeeRoleNewEditForm } from '../employee/employee-role-new-edit-form';

import type { NewEditEmployeeRoleSchemaType } from '../employee/utils/scheme';

type Props = {
  currentData?: IEmployeeRole | null;
};

export function AboutEmployeeRoleNewEditView({ currentData }: Props) {
  const router = useRouter();
  const defaultValues = useMemo(
    () => ({
      role: currentData?.role || '',
      /*   card: currentData?.card || '', */
      isCard: false,
      position_status: currentData?.position_status || 'active',
    }),
    [currentData]
  );
  const { saveScrollPosition, getBackHref } = useScrollLocation();

  const methods = useForm<NewEditEmployeeRoleSchemaType>({
    mode: 'all',
    resolver: zodResolver(NewEditEmployeeRoleSchema),
    defaultValues,
  });
  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;
  /*   const isCard = watch('isCard'); */
  useEffect(() => {
    if (currentData) {
      reset(defaultValues);
    }
  }, [currentData, defaultValues, reset]);

  const onSubmit = handleSubmit(async (data) => {
    try {
      const updatedData: Partial<IEmployeeRole> = {
        role: data.role,
        position_status: data.position_status,
      };

      /*       if (isCard && data.card) {
        updatedData.card = data.card;
      } */

      await updateEmployeesRole(updatedData);
      toast.success(currentData ? 'Змінено успішно!' : 'Створено успішно!');
      router.push(paths.dashboard.about.employeeRole);
    } catch (error) {
      console.error(error);
    }
  });
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading={
          currentData ? `Редагування посади - ${currentData?.role}` : 'Створення нової посади'
        }
        links={[
          { name: 'Головна', href: paths.dashboard.root },
          { name: 'Про заклад', href: paths.dashboard.about.root },
          {
            name: 'Посади закладу',
            href: getBackHref(paths.dashboard.about.employeeRole),
            onClick: () => saveScrollPosition(),
          },
          {
            name: currentData ? currentData?.role : 'Нова посада',
            href: paths.dashboard.about.employeeRole,
          },
        ]}
        action={
          <LoadingButton variant="contained" loading={isSubmitting} onClick={onSubmit}>
            Зберегти
          </LoadingButton>
        }
      />
      <Form methods={methods} onSubmit={onSubmit}>
        <EmployeeRoleNewEditForm />
      </Form>
    </DashboardContent>
  );
}
