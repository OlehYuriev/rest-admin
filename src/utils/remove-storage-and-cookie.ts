import { removeStorage } from 'src/hooks/use-local-storage';

import { deleteCookie } from './cookie';

export function removeStorageAndCookie(STORAGE_ACCESS_TOKEN: string) {
  removeStorage(STORAGE_ACCESS_TOKEN);
  deleteCookie('refreshToken');
}
