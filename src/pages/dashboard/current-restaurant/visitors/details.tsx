import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { VisitorsDetailsView } from 'src/sections/current-restaurant/visitors/view';

// ----------------------------------------------------------------------

const metadata = { title: `Інформація про відвідувача - ${CONFIG.appName}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <VisitorsDetailsView />
    </>
  );
}
