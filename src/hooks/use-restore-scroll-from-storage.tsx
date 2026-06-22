// src/hooks/use-restore-scroll-from-storage.ts
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { getStorage, removeStorage } from './use-local-storage';

export function useRestoreScrollFromStorage(loading: boolean) {
  const location = useLocation();

  useEffect(() => {
    const scrollY = getStorage('fromScrollY');

    if (scrollY && !loading) {
      const isSamePage = scrollY.page?.includes(location.pathname);

      if (isSamePage) {
        setTimeout(() => {
          window.scrollTo(0, parseInt(scrollY.fromScrollY, 10));
        }, 0);
      }

      removeStorage('fromScrollY');
    }
  }, [loading, location.pathname]);
}
