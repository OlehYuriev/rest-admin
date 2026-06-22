import type { IDatePickerControl } from 'src/types/common';
import type { UseSetStateReturn } from 'src/hooks/use-set-state';
import type { TReceipt, IReceiptTableFilters } from 'src/types/receipt';

import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { formHelperTextClasses } from '@mui/material/FormHelperText';

import { useDebounce } from 'src/hooks/use-debounce';

import { delayTime } from 'src/constants';

import { Iconify } from 'src/components/iconify';

import { ReceiptReportButton } from './receipt-report-button';
import { ReceiptTableFiltersResult } from './receipt-table-filters-result';

// ----------------------------------------------------------------------

type Props = {
  dateError: boolean;
  onResetPage: () => void;
  filters: UseSetStateReturn<IReceiptTableFilters>;
  totalResults: number;
  tableData: TReceipt[];
};

export function ReceiptTableToolbar({
  filters,
  onResetPage,
  dateError,
  totalResults,
  tableData,
}: Props) {
  const [number, setNumber] = useState(filters.state.search);

  const debouncedNumber = useDebounce(number, delayTime);
  const canReset =
    !!number.trim() ||
    filters.state.status !== 'all' ||
    (!!filters.state.startDate && !!filters.state.endDate);

  const handleFilterName = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onResetPage();
      setNumber(event.target.value);
    },
    [onResetPage]
  );

  const handleFilterStartDate = useCallback(
    (newValue: IDatePickerControl) => {
      onResetPage();
      filters.setState({ startDate: newValue });
    },
    [filters, onResetPage]
  );

  const handleFilterEndDate = useCallback(
    (newValue: IDatePickerControl) => {
      onResetPage();
      filters.setState({ endDate: newValue });
    },
    [filters, onResetPage]
  );

  useEffect(() => {
    if (number === '' && filters.state.search === '') return;
    if (debouncedNumber !== filters.state.search) {
      filters.setState({ search: debouncedNumber });
    }
  }, [debouncedNumber, filters, number]);
  return (
    <>
      <Stack
        spacing={2}
        alignItems={{ xs: 'flex-end', md: 'center' }}
        direction={{ xs: 'column', md: 'row' }}
        sx={{ p: 2.5, pr: { xs: 2.5, md: 1 } }}
      >
        <DatePicker
          label="Від"
          value={filters.state.startDate}
          onChange={handleFilterStartDate}
          slotProps={{ textField: { fullWidth: true } }}
          sx={{ maxWidth: { md: 200 } }}
        />

        <DatePicker
          label="До"
          value={filters.state.endDate}
          onChange={handleFilterEndDate}
          slotProps={{
            textField: {
              fullWidth: true,
              error: dateError,
              helperText: dateError ? 'Дата завершення має бути пізнішою за дату початку' : null,
            },
          }}
          sx={{
            maxWidth: { md: 200 },
            [`& .${formHelperTextClasses.root}`]: {
              position: { md: 'absolute' },
              bottom: { md: -40 },
            },
          }}
        />

        <Stack direction="row" alignItems="center" spacing={2} flexGrow={1} sx={{ width: 1 }}>
          <TextField
            fullWidth
            value={number}
            onChange={handleFilterName}
            placeholder="Пошук"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                </InputAdornment>
              ),
            }}
          />
        </Stack>
      </Stack>
      <Stack
        spacing={2}
        alignItems={{ xs: 'flex-end', md: 'center' }}
        direction={{ xs: 'column', md: 'row' }}
        sx={{ p: 2.5, pr: { xs: 2.5, md: 1 } }}
      >
        <ReceiptReportButton tableData={tableData} />
        {canReset && (
          <ReceiptTableFiltersResult
            filters={filters}
            number={number}
            setNumber={setNumber}
            totalResults={totalResults}
            onResetPage={onResetPage}
          />
        )}
      </Stack>
    </>
  );
}
