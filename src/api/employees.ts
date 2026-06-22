import type {
  IEmployees,
  IEmployeeItem,
  EmployeeRoles,
  IEmployeeRole,
  TFetchEmployeesParams,
} from 'src/types/employee';

import { $api } from 'src/utils/axios';
import { endpoints } from 'src/utils/endpoints';

import { getRequest, putRequest } from './api-requests';

export const fetchEmployees = async (params?: TFetchEmployeesParams) => {
  const response = await getRequest<IEmployees, TFetchEmployeesParams>(
    endpoints.admin.employees.root,
    params
  );
  return response;
};

// ----------------------------------------------------------------------
type EmployeeUpdatePayload = Partial<Omit<IEmployeeItem, 'avatar'>> & {
  avatar?: File;
};
export async function updateEmployee(id: string, employee: EmployeeUpdatePayload) {
  const response = await $api.patch(endpoints.admin.employees.update(id), employee, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export const fetchEmployeesRole = async (params?: { position: string }) => {
  const response = await getRequest<EmployeeRoles, { position: string }>(
    endpoints.admin.employees.role,
    params
  );
  return response;
};

export async function updateEmployeesRole(info: Partial<IEmployeeRole>): Promise<IEmployeeRole[]> {
  const response = await putRequest<IEmployeeRole[], Partial<IEmployeeRole>>(
    endpoints.admin.employees.role,
    info
  );

  return response;
}
