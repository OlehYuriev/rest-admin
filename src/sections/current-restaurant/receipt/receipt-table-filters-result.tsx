import type { Dispatch, SetStateAction } from 'react';
import type { Theme, SxProps } from '@mui/material/styles';
import type { IReceiptTableFilters } from 'src/types/receipt';
import type { UseSetStateReturn } from 'src/hooks/use-set-state';

import { useCallback } from 'react';

import Chip from '@mui/material/Chip';

import { fDateRangeShortLabel } from 'src/utils/format-time';

import { chipProps, FiltersBlock, FiltersResult } from 'src/components/filters-result';

import { TabsStatus, TransactionStatus } from './constants/receipt-status.enum';

// ----------------------------------------------------------------------

type Props = {
  totalResults: number;
  sx?: SxProps<Theme>;
  onResetPage: () => void;
  filters: UseSetStateReturn<IReceiptTableFilters>;
  number: string;
  setNumber: Dispatch<SetStateAction<string>>;
};

export function ReceiptTableFiltersResult({
  filters,
  totalResults,
  onResetPage,
  number,
  setNumber,
  sx,
}: Props) {
  function getStatusLabel(status: string): string {
    if (status === TransactionStatus.processing) return TabsStatus.processing;
    if (status === TransactionStatus.success) return TabsStatus.success;
    if (status === TransactionStatus.canceled) return TabsStatus.canceled;
    if (status === TransactionStatus.open) return TabsStatus.open;
    return 'Unknown';
  }

  const handleRemoveNumber = useCallback(() => {
    onResetPage();
    setNumber('');
  }, [onResetPage, setNumber]);

  const handleRemoveStatus = useCallback(() => {
    onResetPage();
    filters.setState({ status: 'all' });
  }, [filters, onResetPage]);

  const handleRemoveDate = useCallback(() => {
    onResetPage();
    filters.setState({ startDate: null, endDate: null });
  }, [filters, onResetPage]);

  const handleReset = useCallback(() => {
    setNumber('');
    filters.setState({
      status: 'all',
      startDate: null,
      endDate: null,
      search: '',
    });

    setNumber('');

    onResetPage();
  }, [filters, onResetPage, setNumber]);

  return (
    <FiltersResult totalResults={totalResults} onReset={handleReset} sx={sx}>
      <FiltersBlock label="Статус:" isShow={filters.state.status !== 'all'}>
        <Chip
          {...chipProps}
          label={getStatusLabel(filters.state.status)}
          onDelete={handleRemoveStatus}
          sx={{ textTransform: 'capitalize' }}
        />
      </FiltersBlock>

      <FiltersBlock
        label="Дата:"
        isShow={Boolean(filters.state.startDate && filters.state.endDate)}
      >
        <Chip
          {...chipProps}
          label={fDateRangeShortLabel(filters.state.startDate, filters.state.endDate)}
          onDelete={handleRemoveDate}
        />
      </FiltersBlock>

      <FiltersBlock label="Пошук:" isShow={!!number}>
        <Chip {...chipProps} label={number} onDelete={handleRemoveNumber} />
      </FiltersBlock>
    </FiltersResult>
  );
}
