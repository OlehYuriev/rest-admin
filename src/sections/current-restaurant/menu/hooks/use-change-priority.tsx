import type { TFetchCategoriesParams } from 'src/api/category';

import { toast } from 'sonner';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { priorityCategory } from 'src/api/category';

export type priorityTableData = {
  id: string;
  priority: number;
};
export const useChangePriorityMutation = (params: TFetchCategoriesParams) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (priorityTableData: priorityTableData[]) =>
      priorityCategory({ data: priorityTableData }),

    onSuccess: () => {
      toast.success('Порядок категорій змінено успішно');
    },

    onError: () => {
      toast.error('Не вдалося зберегти порядок');
    },

    // ✅ синхронизация с сервером
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ['categories', params],
      });
    },
  });
};
