import type { IZone } from 'src/types/zone';

import { Helmet } from 'react-helmet-async';
import { useState, useEffect, useCallback } from 'react';

import { Box, useMediaQuery } from '@mui/material';

import { paths } from 'src/routes/paths';

import useScrollRestoration from 'src/hooks/useScrollRestoration';

import { CONFIG } from 'src/config-global';
import { fetchZones } from 'src/api/table-zone';
import { DashboardContent } from 'src/layouts/dashboard';

import { LoadingScreen } from 'src/components/loading-screen';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { AboutTablePlannerView } from 'src/sections/current-restaurant/about/view';
import { MIN_SIZE_TABLE } from 'src/sections/current-restaurant/about/tables-zones/utils/constants';

import { useAuthContext } from 'src/auth/hooks';

// ----------------------------------------------------------------------

const metadata = { title: `Розташування столів - ${CONFIG.appName}` };

export default function Page() {
  const [data, setData] = useState<IZone[] | null>(null);
  const [loading, setLoading] = useState(true);
  const isSmallScreen = useMediaQuery('(max-width:600px)');
  const { user } = useAuthContext();

  const updateZone = useCallback((dataZone: IZone[]) => {
    const updatedData = dataZone.map((zone: IZone) => ({
      ...zone,
      width: zone.width ?? 10,
      length: zone.length ?? 10,
      sort_order: zone.sort_order ?? 0,
      tables:
        zone.tables?.map((table) => ({
          ...table,
          min_seats: table.min_seats ?? 1,
          max_seats: table.max_seats ?? 1,
          shape: table.shape ?? 'square',
          seats: table.seats ?? 1,
          width: table.width < MIN_SIZE_TABLE ? MIN_SIZE_TABLE : table.width,
          height: table.height < MIN_SIZE_TABLE ? MIN_SIZE_TABLE : table.height,
        })) ?? [],
    }));
    return updatedData;
  }, []);

  const fetchData = useCallback(async () => {
    try {
      const response = await fetchZones();

      const updatedData: IZone[] = updateZone(response);
      setData(updatedData);
      return updatedData;
    } catch (err) {
      console.log(err);
      return [];
    } finally {
      setLoading(false);
    }
  }, [updateZone]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);
  useScrollRestoration(loading);
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      {!user?.synced_with_poster ? (
        <DashboardContent>
          <CustomBreadcrumbs
            heading="Розташування столів"
            links={[
              { name: 'Головна', href: paths.dashboard.root },
              { name: 'Розташування столів' },
            ]}
          />
          <Box component="h1">Синхронізуйтесь з Постером </Box>
        </DashboardContent>
      ) : loading ? (
        <LoadingScreen />
      ) : isSmallScreen ? (
        <DashboardContent>
          <CustomBreadcrumbs
            heading="Розташування столів"
            links={[
              { name: 'Головна', href: paths.dashboard.root },
              { name: 'Розташування столів' },
            ]}
          />
          <Box component="h1">Редагувати столи можна лише на пристрої з більшим екраном </Box>
        </DashboardContent>
      ) : !user?.synced_with_poster ? (
        <DashboardContent>
          <CustomBreadcrumbs
            heading="Розташування столів"
            links={[
              { name: 'Головна', href: paths.dashboard.root },
              { name: 'Розташування столів' },
            ]}
          />
          <Box component="h1">Синхронізуйтесь з Постером </Box>
        </DashboardContent>
      ) : (
        <DashboardContent>
          <CustomBreadcrumbs
            heading="Розташування столів"
            links={[
              { name: 'Головна', href: paths.dashboard.root },
              { name: 'Розташування столів' },
            ]}
          />

          <AboutTablePlannerView data={data} fetchData={fetchData} />
        </DashboardContent>
      )}
    </>
  );
}
