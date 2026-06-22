// ----------------------------------------------------------------------

export function rowInPage<T>(data: T[], page: number, rowsPerPage: number) {
  return data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
}

// ----------------------------------------------------------------------

export function emptyRows(page: number, rowsPerPage: number, arrayLength: number) {
  return page ? Math.max(0, (1 + page) * rowsPerPage - arrayLength) : 0;
}

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------
const getNestedValue = (obj: any, path: string): any =>
  path.split('.').reduce((acc, key) => acc?.[key], obj);

export const getComparator = (order: 'asc' | 'desc', orderBy: string) => (a: any, b: any) => {
  const valueA = getNestedValue(a, orderBy) || '';
  const valueB = getNestedValue(b, orderBy) || '';

  if (valueA < valueB) {
    return order === 'asc' ? -1 : 1;
  }
  if (valueA > valueB) {
    return order === 'asc' ? 1 : -1;
  }
  return 0;
};

// ----------------------------------------------------------------------

export type applyFilterProps<T> = {
  inputData: T[];
  comparator: (a: T, b: T) => number;
};

export function applyFilter<T>({ inputData, comparator }: applyFilterProps<T>) {
  const stabilizedThis = inputData.map((el, index) => [el, index] as const);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  return stabilizedThis.map((el) => el[0]);
}
