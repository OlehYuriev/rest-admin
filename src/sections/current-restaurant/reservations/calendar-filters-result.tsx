import type { Theme, SxProps } from '@mui/material/styles';
import type { ICalendarFilters } from 'src/types/reservation';
import type { UseSetStateReturn } from 'src/hooks/use-set-state';

import { useCallback } from 'react';

import Chip from '@mui/material/Chip';

import { chipProps, FiltersBlock, FiltersResult } from 'src/components/filters-result';

// ----------------------------------------------------------------------

type Props = {
  totalResults: number;
  sx?: SxProps<Theme>;
  filters: UseSetStateReturn<ICalendarFilters>;
};

export function CalendarFiltersResult({ filters, totalResults, sx }: Props) {
  /*   const handleRemoveDate = useCallback(() => {
    filters.setState({ startDate: null, endDate: null });
  }, [filters]);
 */
  const handleRemovePhone = useCallback(() => {
    filters.setState({ phone: '' });
  }, [filters]);
  const handleRemoveNumberReservation = useCallback(() => {
    filters.setState({ number: '' });
  }, [filters]);

  return (
    <FiltersResult totalResults={totalResults} onReset={filters.onResetState} sx={sx}>
      <FiltersBlock label="Телефон:" isShow={Boolean(filters.state.phone)}>
        <Chip {...chipProps} label={filters.state.phone} onDelete={handleRemovePhone} />
      </FiltersBlock>
      <FiltersBlock label="Номер замовлення:" isShow={Boolean(filters.state.number)}>
        <Chip
          {...chipProps}
          label={filters.state.number}
          onDelete={handleRemoveNumberReservation}
        />
      </FiltersBlock>
      {/*       <FiltersBlock label="Час:" isShow={Boolean(filters.state.startDate && filters.state.endDate)}>
        <Chip
          {...chipProps}
          label={fDateRangeShortLabel(filters.state.startDate, filters.state.endDate)}
          onDelete={handleRemoveDate}
        />
      </FiltersBlock> */}
    </FiltersResult>
  );
}
