import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { HomeView } from 'src/sections/current-restaurant/analytics/view';

// ----------------------------------------------------------------------

const metadata = { title: `Головна - ${CONFIG.appName}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <HomeView />
    </>
  );
}
