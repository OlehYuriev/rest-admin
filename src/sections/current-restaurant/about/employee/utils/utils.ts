import type { IEmployeeItem } from 'src/types/employee';

export const getEmployeeValues = (currentUser?: IEmployeeItem) => ({
  avatar: currentUser?.avatar?.m || '',
  name: currentUser?.name || '',
  phone: currentUser?.phone || '',
  externalRoleName: currentUser?.externalRoleName || '',
  isDefaultForPoster: currentUser?.isDefaultForPoster || false,
  status: currentUser?.status === 'blocked',
});
