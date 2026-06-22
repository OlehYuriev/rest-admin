import { Helmet } from 'react-helmet-async';

import useScrollRestoration from 'src/hooks/useScrollRestoration';

import { CONFIG } from 'src/config-global';

import { ProfileView } from 'src/sections/profile/view/profile';

// ----------------------------------------------------------------------

const metadata = { title: `Профіль - ${CONFIG.appName}` };

export default function Page() {
  useScrollRestoration(false);
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <ProfileView />
    </>
  );
}
