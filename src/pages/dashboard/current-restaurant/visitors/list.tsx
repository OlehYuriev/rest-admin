import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { VisitorsListView } from 'src/sections/current-restaurant/visitors/view';

// ----------------------------------------------------------------------

const metadata = { title: `Відвідувачі закладу - ${CONFIG.appName}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <VisitorsListView />
    </>
  );
}
