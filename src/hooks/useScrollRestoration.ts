import { useEffect } from 'react';

import { setStorage, getStorage, removeStorage } from './use-local-storage';

const useScrollRestoration = (isLoading: boolean) => {
  const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
  useEffect(() => {
    const saveScrollPosition = () => {
      setStorage('scrollY', String(window.scrollY));
    };

    window.addEventListener('beforeunload', saveScrollPosition);
    window.addEventListener('unload', saveScrollPosition);

    return () => {
      window.removeEventListener('beforeunload', saveScrollPosition);
      window.removeEventListener('unload', saveScrollPosition);
    };
  }, []);

  useEffect(() => {
    const scrollY = getStorage('scrollY');
    if (scrollY && !isLoading && navEntry.type === 'reload') {
      setTimeout(() => {
        window.scrollTo(0, parseInt(scrollY, 10));
        removeStorage('scrollY');
      }, 0);
    }
  }, [isLoading, navEntry.type]);
};

export default useScrollRestoration;
