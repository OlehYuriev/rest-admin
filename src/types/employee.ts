import type { IImage } from './image';

export type IEmployees = {
  data: IEmployeeItem[];
  total: number;
  totalDeleted: number;
  totalActive: number;
  limit: number;
  offset: number;
};

export type TFetchEmployeesParams = {
  offset: string;
  limit: string;
  name?: string;
  position?: string;
  status?: TStatusEmployee;
};
export type IEmployeeItem = {
  id: string;
  name: string;
  avatar: IImage;
  phone: string;
  externalRoleName: string;
  externalRoleId: number;
  externalId: number;
  status: string;
  card: string;
  isDefaultForPoster: boolean;
  telegramId: string | null;
};

export type IEmployeeTableFilters = {
  name: string;
  position: string;
  status: TStatusEmployee;
};
export type EmployeeRoles = Record<string, Omit<IEmployeeRole, 'role'>>;
export type IEmployeeRole = {
  role: string;
  card: string;
  count: number;
  position_status: 'active' | 'blocked';
};

export type TStatusEmployee = 'active' | 'blocked' | 'deleted_in_poster' | 'all';
