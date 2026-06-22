import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { IS_PROD } from 'src/constants';
import { CONFIG } from 'src/config-global';
import { DashboardLayout } from 'src/layouts/dashboard';

import { LoadingScreen } from 'src/components/loading-screen';

import { AuthGuard } from 'src/auth/guard';

// ----------------------------------------------------------------------

const HomePage = lazy(() => import('src/pages/dashboard/current-restaurant/home'));
const VisitorsListPage = lazy(() => import('src/pages/dashboard/current-restaurant/visitors/list'));
const VisitorsDetailsPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/visitors/details')
);
// ----------------------------------------------------------------------
const MenuCategoryPage = lazy(() => import('src/pages/dashboard/current-restaurant/menu/category'));

const MenuCategoryEditPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/menu/category-edit')
);

const MenuCategoryNewPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/menu/category-new')
);

const MenuPositionEditPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/menu/position-edit')
);
const PositionsListPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/menu/positions')
);

const PrepackListPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/menu/prepack-list')
);

const PrepackNewPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/menu/prepack-new')
);

const PrepackEditPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/menu/prepack-edit')
);
// ----------------------------------------------------------------------

const GeneralInfoPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/about/general-info')
);
const EmployeeListPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/about/employee-list')
);
const EmployeeRoleListPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/about/employee-role-list')
);
const EmployeeRoleNewPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/about/employee-role-new')
);
const EmployeeRoleEditPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/about/employee-role-edit')
);
const TablePlannerPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/about/table-planner')
);
const IntegrationPage = lazy(
  () => import('src/pages/dashboard/current-restaurant/about/integration')
);

// ----------------------------------------------------------------------
const ReservationsPage = lazy(() => import('src/pages/dashboard/current-restaurant/reservations'));

const ProfilePage = lazy(() => import('src/pages/dashboard/profile'));

const ReceiptPage = lazy(() => import('src/pages/dashboard/current-restaurant/receipt/list'));
// ----------------------------------------------------------------------

const layoutContent = (
  <DashboardLayout>
    <Suspense fallback={<LoadingScreen />}>
      <Outlet />
    </Suspense>
  </DashboardLayout>
);

export const dashboardRoutes = [
  {
    path: 'dashboard',
    element: CONFIG.auth.skip ? <>{layoutContent}</> : <AuthGuard>{layoutContent}</AuthGuard>,
    children: [
      { element: <HomePage />, index: true },
      {
        path: 'profile',
        element: <ProfilePage />,
      },

      {
        path: 'reservations',
        element: <ReservationsPage />,
      },
      {
        path: 'receipt',
        children: [{ index: true, element: <ReceiptPage /> }],
      },
      {
        path: 'visitors',
        children: [
          { index: true, element: <VisitorsListPage /> },
          { path: ':id', element: <VisitorsDetailsPage /> },
        ],
      },

      {
        path: 'about',
        children: [
          { index: true, element: <GeneralInfoPage /> },

          { path: 'employee', element: <EmployeeListPage /> },
          { path: 'employee-role', element: <EmployeeRoleListPage /> },
          { path: 'employee-role/new', element: <EmployeeRoleNewPage /> },
          { path: 'employee-role/:id/edit', element: <EmployeeRoleEditPage /> },
          { path: 'table-planner', element: <TablePlannerPage /> },
          { path: 'integration', element: <IntegrationPage /> },
        ],
      },
      {
        path: 'menu',
        children: [
          { index: true, element: <MenuCategoryPage /> },
          {
            path: 'category',
            children: [
              { index: true, element: <MenuCategoryPage /> },
              { path: 'new', element: <MenuCategoryNewPage /> },
              { path: ':id/edit', element: <MenuCategoryEditPage /> },
            ],
          },

          {
            path: 'position',
            children: [
              { index: true, element: <PositionsListPage /> },
              { path: ':id/edit', element: <MenuPositionEditPage /> },
            ],
          },
          ...(!IS_PROD
            ? [
                {
                  path: 'prepack',
                  children: [
                    { index: true, element: <PrepackListPage /> },
                    { path: 'new', element: <PrepackNewPage /> },
                    { path: ':id/edit', element: <PrepackEditPage /> },
                  ],
                },
              ]
            : []),
        ],
      },
    ],
  },
];
