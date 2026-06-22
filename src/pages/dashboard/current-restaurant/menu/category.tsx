import { Helmet } from 'react-helmet-async';

import { Button } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { CONFIG } from 'src/config-global';
import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { MenuCategoryListView } from 'src/sections/current-restaurant/menu/view';

// ----------------------------------------------------------------------

const metadata = { title: `Категорії страв - ${CONFIG.appName}` };

export default function Page() {
  const router = useRouter();
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <DashboardContent>
        <CustomBreadcrumbs
          heading="Категорії страв"
          links={[{ name: 'Головна', href: paths.dashboard.root }, { name: 'Категорії страв' }]}
          action={
            <Button
              type="submit"
              variant="contained"
              sx={{ ml: 2 }}
              onClick={() => router.push(paths.dashboard.menu.categoryNew)}
            >
              Створити категорію
            </Button>
          }
        />
        <MenuCategoryListView />
      </DashboardContent>
    </>
  );
}
