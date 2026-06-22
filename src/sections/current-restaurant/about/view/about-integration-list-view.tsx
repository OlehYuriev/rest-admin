import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { EmptyContent } from 'src/components/empty-content';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { IntegrationList } from '../integration/integration-list';
import { IntegrationSystem } from '../integration/data/integration-system';

// ----------------------------------------------------------------------

export function IntegrationListView() {
  const notFound = !IntegrationSystem.length;

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Інтеграції"
        links={[{ name: 'Головна', href: paths.dashboard.root }, { name: 'Інтеграції' }]}
      />

      {notFound && <EmptyContent filled sx={{ py: 10 }} />}

      <IntegrationList systems={IntegrationSystem} />
    </DashboardContent>
  );
}
