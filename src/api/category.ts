import type { IMenuCategoryItem } from 'src/types/menu-category';

import { $api } from 'src/utils/axios';
import { endpoints } from 'src/utils/endpoints';

import { getRequest, putRequest, postRequest, postImageRequest } from './api-requests';

export type TFetchCategoriesParams = {
  search?: string;
  status?: string;
};

export const fetchCategories = async (params?: TFetchCategoriesParams) => {
  const response = await getRequest<IMenuCategoryItem[], TFetchCategoriesParams>(
    endpoints.admin.category.categories,
    params
  );

  return response;
};
// ----------------------------------------------------------------------
export const fetchCategoryById = async (id: string) => {
  const response = await getRequest<IMenuCategoryItem>(endpoints.admin.category.item(id));
  return response;
};

// ----------------------------------------------------------------------

type TUpdateCategory = {
  translations: Record<
    string,
    {
      name: string;
    }
  >;
  status: string;
};

export async function updateCategory(
  id: string,
  categoryInfo: TUpdateCategory
): Promise<IMenuCategoryItem> {
  const response = await putRequest<IMenuCategoryItem, TUpdateCategory>(
    endpoints.admin.category.item(id),
    categoryInfo
  );

  return response;
}

export async function createCategory(categoryInfo: TUpdateCategory): Promise<IMenuCategoryItem> {
  const response = await postRequest<IMenuCategoryItem, TUpdateCategory>(
    endpoints.admin.category.categories,
    categoryInfo
  );

  return response;
}

// ----------------------------------------------------------------------

export async function deleteCategory(data: string[]): Promise<void> {
  await $api.delete(endpoints.admin.category.categories, {
    data: { categoryIds: data },
  });
}

// ----------------------------------------------------------------------

type TPriorityCategory = {
  data: {
    id: string;
    priority: number;
  }[];
};

export async function priorityCategory(priority: TPriorityCategory): Promise<IMenuCategoryItem> {
  const response = await putRequest<IMenuCategoryItem, TPriorityCategory>(
    endpoints.admin.category.categories,
    priority
  );

  return response;
}
// ----------------------------------------------------------------------

export async function changeCategory(id: string, data: string[]): Promise<void> {
  await postRequest<string, { dishIds: string[] }>(endpoints.admin.category.change(id), {
    dishIds: data,
  });
}

// ----------------------------------------------------------------------

export async function uploadCategoryImage(
  categoryId: string,
  image: File
): Promise<IMenuCategoryItem> {
  const response = await postImageRequest<IMenuCategoryItem>(
    endpoints.admin.category.image(categoryId),
    'category_image',
    image
  );
  return response;
}
