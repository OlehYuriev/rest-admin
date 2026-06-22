import type { IAboutGeneralInfo } from 'src/types/about-general-info';

import { Helmet } from 'react-helmet-async';

import { endpoints } from 'src/utils/endpoints';

import { CONFIG } from 'src/config-global';
import { useFetchData } from 'src/api/hooks/useFetchData';

import { LoadingScreen } from 'src/components/loading-screen';

import { AboutGeneralInfo } from 'src/sections/current-restaurant/about/view';

// ----------------------------------------------------------------------

const metadata = { title: `Загальна інформація - ${CONFIG.appName}` };

export default function Page() {
  const { data, loading, fetchData } = useFetchData<IAboutGeneralInfo>(
    endpoints.admin.restaurants.root
  );

  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      {loading ? (
        <LoadingScreen />
      ) : (
        <AboutGeneralInfo currentRestaurant={data} fetchData={fetchData} />
      )}
    </>
  );
}
