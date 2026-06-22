import { Helmet } from 'react-helmet-async';

import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';
import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { AboutEmployeeListView } from 'src/sections/current-restaurant/about/view';

// ----------------------------------------------------------------------

const metadata = { title: `Працівники - ${CONFIG.appName}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <DashboardContent>
        <CustomBreadcrumbs
          heading="Працівники закладу"
          links={[{ name: 'Головна', href: paths.dashboard.root }, { name: 'Працівники закладу' }]}
        />
        <AboutEmployeeListView />{' '}
      </DashboardContent>
    </>
  );
}
