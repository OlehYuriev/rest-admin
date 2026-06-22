import { Helmet } from 'react-helmet-async';

import { Box } from '@mui/material';

import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';
import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { CalendarView } from 'src/sections/current-restaurant/reservations/view';

import { useAuthContext } from 'src/auth/hooks';

// ----------------------------------------------------------------------

const metadata = { title: `Бронювання - ${CONFIG.appName}` };

export default function Page() {
  const { user } = useAuthContext();
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      {!user?.synced_with_poster ? (
        <DashboardContent>
          <CustomBreadcrumbs
            heading="Усі бронювання"
            links={[{ name: 'Головна', href: paths.dashboard.root }, { name: 'Усі бронювання' }]}
          />
          <Box component="h1">Синхронізуйтесь з Постером </Box>
        </DashboardContent>
      ) : (
        <CalendarView />
      )}
    </>
  );
}
