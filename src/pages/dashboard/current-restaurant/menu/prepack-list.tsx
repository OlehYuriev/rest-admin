import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { MenuPrepackListView } from 'src/sections/current-restaurant/menu/view';

// ----------------------------------------------------------------------

const metadata = { title: `Напівфабрикати - ${CONFIG.appName}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <MenuPrepackListView />
    </>
  );
}
