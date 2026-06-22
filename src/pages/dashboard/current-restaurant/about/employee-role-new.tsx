import { Helmet } from 'react-helmet-async';

import useScrollRestoration from 'src/hooks/useScrollRestoration';

import { CONFIG } from 'src/config-global';

import { AboutEmployeeRoleNewEditView } from 'src/sections/current-restaurant/about/view/about-employee-role-new-edit';

// ----------------------------------------------------------------------

const metadata = { title: `Додати нову посаду- ${CONFIG.appName}` };

export default function Page() {
  useScrollRestoration(false);
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <AboutEmployeeRoleNewEditView />
    </>
  );
}
