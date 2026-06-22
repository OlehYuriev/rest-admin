import type { IMenuPositionItem } from 'src/types/menu-position';
import type { IMenuCategoryItem } from 'src/types/menu-category';

import { useParams } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { useState, useEffect, useCallback } from 'react';

import useScrollRestoration from 'src/hooks/useScrollRestoration';

import { endpoints } from 'src/utils/endpoints';

import { CONFIG } from 'src/config-global';
import { fetchCategories } from 'src/api/category';
import { useFetchData } from 'src/api/hooks/useFetchData';

import { LoadingScreen } from 'src/components/loading-screen';

import { MenuPositionNewEditView } from 'src/sections/current-restaurant/menu/view';

// ----------------------------------------------------------------------

const metadata = { title: `Редагувати позицію - ${CONFIG.appName}` };

export default function Page() {
  const { id = '' } = useParams();
  const [categories, setCategories] = useState<IMenuCategoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { data: currentPosition, loading: positionLoading } = useFetchData<IMenuPositionItem>(
    endpoints.admin.position.item(id)
  );
  const [loadingScroll, setLoadingScroll] = useState(true);
  const fetchCategoriesData = useCallback(async () => {
    try {
      const response = await fetchCategories();
      setCategories(response || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategoriesData();
  }, [fetchCategoriesData]);
  useEffect(() => {
    if (!loading && !positionLoading) {
      setLoadingScroll(false);
    }
  }, [loading, positionLoading]);

  useScrollRestoration(loadingScroll);
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      {loading || positionLoading ? (
        <LoadingScreen />
      ) : (
        <MenuPositionNewEditView currentData={currentPosition} categories={categories} />
      )}
    </>
  );
}
