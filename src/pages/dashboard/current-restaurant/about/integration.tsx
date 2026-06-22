import { Helmet } from 'react-helmet-async';

import useScrollRestoration from 'src/hooks/useScrollRestoration';

import { CONFIG } from 'src/config-global';

import { IntegrationListView } from 'src/sections/current-restaurant/about/view';

// ----------------------------------------------------------------------

const metadata = { title: `Інтеграція - ${CONFIG.appName}` };

export default function Page() {
  useScrollRestoration(false);
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <IntegrationListView />
    </>
  );
}
