import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { MenuPositionListView } from 'src/sections/current-restaurant/menu/view';

// ----------------------------------------------------------------------

const metadata = { title: `Позиції - ${CONFIG.appName}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <MenuPositionListView />
    </>
  );
}
