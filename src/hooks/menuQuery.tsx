import type { TParamsPositions } from 'src/api/positions';

import { useQuery } from '@tanstack/react-query';

import { fetchPositions } from 'src/api/positions';
import { fetchCategories, type TFetchCategoriesParams } from 'src/api/category';

export function usePositionQuery(params?: TParamsPositions) {
  const { data, isLoading, isFetching, isError, error } = useQuery({
    queryKey: params ? ['position', params] : ['position', 'all'],
    queryFn: () => fetchPositions(params),
    staleTime: 300000,
    /*     placeholderData: (previousData) => previousData, */
    retry: 1,
  });
  return { data, isLoading, isFetching, isError, error };
}

export function useCategoryQuery(params?: TFetchCategoriesParams) {
  const { data, isLoading, isFetching, isError, error } = useQuery({
    queryKey: params ? ['categories', params] : ['categories', 'all'],
    queryFn: () => fetchCategories(params),
    staleTime: 300000,
    placeholderData: (previousData) => previousData,
    retry: 1,
  });
  return { data, isLoading, isFetching, isError, error };
}
