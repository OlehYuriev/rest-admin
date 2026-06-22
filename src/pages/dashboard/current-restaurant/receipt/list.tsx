import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ReceiptListView } from 'src/sections/current-restaurant/receipt/view';

// ----------------------------------------------------------------------

const metadata = { title: `Чеки - ${CONFIG.appName}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <ReceiptListView />
    </>
  );
}
