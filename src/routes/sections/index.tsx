import { lazy } from 'react';
import { Navigate, useRoutes } from 'react-router-dom';

import { CONFIG } from 'src/config-global';

import { useAuthContext } from 'src/auth/hooks';

import { paths } from '../paths';
import { authRoutes } from './auth';
import { mainRoutes } from './main';
import { dashboardRoutes } from './dashboard';

const Page404 = lazy(() => import('src/pages/error/404'));
// ----------------------------------------------------------------------

export function Router() {
  const { user } = useAuthContext();
  return useRoutes([
    {
      path: '/',
      element: <Navigate to={CONFIG.auth.redirectPath} replace />,
    },

    // Auth
    ...authRoutes,

    // Dashboard
    ...(user?.role === 'super-admin'
      ? [{ path: paths.dashboard.root, element: <Page404 /> }]
      : dashboardRoutes),
    /*     ...dashboardRoutes, */

    // Main
    ...mainRoutes,

    // No match
    { path: '*', element: <Navigate to={paths.dashboard.root} replace /> },
  ]);
}
