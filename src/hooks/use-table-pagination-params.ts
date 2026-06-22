import { useSearchParams } from 'react-router-dom';

import { DEFAULT_ROWS_PER_PAGE } from 'src/constants';

export function useTablePaginationParams() {
  const [searchParams] = useSearchParams();

  const rowsPerPage = Number(searchParams.get('rowsPerPage')) || DEFAULT_ROWS_PER_PAGE;
  const page = Number(searchParams.get('page')) ? Number(searchParams.get('page')) - 1 : 0;

  return {
    rowsPerPage,
    page,
  };
}
