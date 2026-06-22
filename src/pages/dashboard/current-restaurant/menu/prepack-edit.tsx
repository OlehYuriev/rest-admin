import type { TPrepackItem } from 'src/types/prepack';

import { useParams } from 'react-router';
import { Helmet } from 'react-helmet-async';

import { endpoints } from 'src/utils/endpoints';

import { CONFIG } from 'src/config-global';
import { useFetchData } from 'src/api/hooks/useFetchData';

import { LoadingScreen } from 'src/components/loading-screen';

import { MenuPrepackNewEditView } from 'src/sections/current-restaurant/menu/view/menu-prepack-new-edit-view';

// ----------------------------------------------------------------------

const metadata = { title: `Редагування напівфабриката - ${CONFIG.appName}` };

export default function Page() {
  const { id = '' } = useParams();
  const { data, loading } = useFetchData<TPrepackItem>(endpoints.admin.prepack.item(id));

  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      {loading ? <LoadingScreen /> : <MenuPrepackNewEditView currentData={data} />}
    </>
  );
}
