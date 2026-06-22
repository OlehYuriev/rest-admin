import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { AboutEmployeeRoleListView } from 'src/sections/current-restaurant/about/view';

// ----------------------------------------------------------------------

const metadata = { title: `Посада - ${CONFIG.appName}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <AboutEmployeeRoleListView />
    </>
  );
}
