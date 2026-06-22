// src/hooks/use-navigation-info.ts
import { useLocation, useNavigate } from 'react-router-dom';

export function useNavigationInfo() {
  const location = useLocation();
  const navigate = useNavigate();

  const goToEditPage = (url: string) => {
    navigate(url, {
      state: {
        from: `${location.pathname}${location.search}${location.hash}`,
        fromScrollY: window.scrollY,
      },
    });
  };

  return {
    location,
    navigate,
    goToEditPage,
  };
}
