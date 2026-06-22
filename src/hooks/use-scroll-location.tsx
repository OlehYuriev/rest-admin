// hooks/useScrollLocation.ts
import { useLocation } from 'react-router-dom';

import { setStorage } from './use-local-storage';

export function useScrollLocation() {
  const location = useLocation();

  const scrollY = location?.state?.fromScrollY ?? 0;
  const page = location?.state?.from ?? '';

  const saveScrollPosition = () => {
    setStorage('fromScrollY', { fromScrollY: scrollY, page });
  };

  const getBackHref = (fallbackHref: string) =>
    location?.state?.from?.includes(fallbackHref) ? location.state.from : fallbackHref;

  return {
    scrollY,
    page,
    saveScrollPosition,
    getBackHref,
  };
}
