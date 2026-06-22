import type { IMenuCategoryItem } from 'src/types/menu-category';

import { Helmet } from 'react-helmet-async';

import { endpoints } from 'src/utils/endpoints';

import { CONFIG } from 'src/config-global';
import { useFetchData } from 'src/api/hooks/useFetchData';

import { LoadingScreen } from 'src/components/loading-screen';

import { MenuCategoryNewEditView } from 'src/sections/current-restaurant/menu/view';

// ----------------------------------------------------------------------

const metadata = { title: `Нова категорія - ${CONFIG.appName}` };

export default function Page() {
  const { data, loading } = useFetchData<IMenuCategoryItem[]>(endpoints.admin.category.categories);

  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      {loading ? (
        <LoadingScreen />
      ) : (
        <MenuCategoryNewEditView categories={data} allCategories={data} />
      )}
    </>
  );
}
