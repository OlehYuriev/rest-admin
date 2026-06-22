import type { TFetchCategoriesParams } from 'src/api/category';
import type { IMenuCategoryItem } from 'src/types/menu-category';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deleteCategory } from 'src/api/category';

export const useDeleteCategoryMutation = (params: TFetchCategoriesParams) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (ids: string[]) => deleteCategory(ids),

    // 🔥 OPTIMISTIC UPDATE
    onMutate: async (ids) => {
      await queryClient.cancelQueries({
        queryKey: ['categories', params],
      });

      const previousCategories = queryClient.getQueryData<IMenuCategoryItem[]>([
        'categories',
        params,
      ]);

      queryClient.setQueryData<IMenuCategoryItem[]>(['categories', params], (old) =>
        old ? old.filter((cat) => !ids.includes(cat.id)) : old
      );

      return { previousCategories };
    },

    // ❌ rollback если ошибка
    onError: (_err, _ids, context) => {
      if (context?.previousCategories) {
        queryClient.setQueryData(['categories', params], context.previousCategories);
      }
    },

    // ✅ синхронизация с сервером
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ['categories', params],
      });
    },
  });
};
