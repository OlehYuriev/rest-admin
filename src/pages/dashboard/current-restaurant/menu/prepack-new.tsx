import { Helmet } from 'react-helmet-async';

import useScrollRestoration from 'src/hooks/useScrollRestoration';

import { CONFIG } from 'src/config-global';

import { MenuPrepackNewEditView } from 'src/sections/current-restaurant/menu/view/menu-prepack-new-edit-view';

// ----------------------------------------------------------------------

const metadata = { title: `Створити напівфабрикат - ${CONFIG.appName}` };

export default function Page() {
  useScrollRestoration(false);
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <MenuPrepackNewEditView />
    </>
  );
}
