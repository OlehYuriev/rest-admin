import type { IMenuCategoryItem } from 'src/types/menu-category';

import { useParams } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { useState, useEffect, useCallback } from 'react';

import useScrollRestoration from 'src/hooks/useScrollRestoration';

import { CONFIG } from 'src/config-global';
import { fetchCategories, fetchCategoryById } from 'src/api/category';

import { LoadingScreen } from 'src/components/loading-screen';

import { MenuCategoryNewEditView } from 'src/sections/current-restaurant/menu/view';

// ----------------------------------------------------------------------

const metadata = { title: `Редагувати категорію - ${CONFIG.appName}` };

export default function Page() {
  const { id = '' } = useParams();
  const [currentData, setCurrentData] = useState<IMenuCategoryItem | null>(null);
  const [categories, setCategories] = useState<IMenuCategoryItem[]>([]);
  const [allCategories, setAllCategories] = useState<IMenuCategoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const response = await fetchCategories();
      const data = await fetchCategoryById(id);

      setCurrentData(data);
      setCategories(response?.filter((category) => category.id !== id) || []);
      setAllCategories(response || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);
  useScrollRestoration(loading);
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      {loading ? (
        <LoadingScreen />
      ) : (
        <MenuCategoryNewEditView
          currentData={currentData}
          categories={categories}
          allCategories={allCategories}
        />
      )}
    </>
  );
}
