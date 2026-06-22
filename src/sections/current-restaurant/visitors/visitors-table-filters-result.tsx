import type { Dispatch, SetStateAction } from 'react';
import type { Theme, SxProps } from '@mui/material/styles';
import type { IVisitorsTableFilters } from 'src/types/visitors';
import type { UseSetStateReturn } from 'src/hooks/use-set-state';

import { useCallback } from 'react';

import Chip from '@mui/material/Chip';

import { chipProps, FiltersBlock, FiltersResult } from 'src/components/filters-result';

// ----------------------------------------------------------------------

type Props = {
  totalResults: number;
  sx?: SxProps<Theme>;
  onResetPage: () => void;
  filters: UseSetStateReturn<IVisitorsTableFilters>;
  setName: Dispatch<SetStateAction<string>>;
  setPhone: Dispatch<SetStateAction<string>>;
  name: string;
  phone: string;
};

export function VisitorsTableFiltersResult({
  filters,
  onResetPage,
  totalResults,
  sx,
  setName,
  setPhone,
  name,
  phone,
}: Props) {
  const handleRemoveName = useCallback(() => {
    onResetPage();
    setName('');
  }, [onResetPage, setName]);

  const handleRemovePhoneNumber = useCallback(() => {
    onResetPage();

    setPhone('');
  }, [onResetPage, setPhone]);

  const handleRemoveStatus = useCallback(() => {
    onResetPage();
    filters.setState({ status: 'all' });
  }, [filters, onResetPage]);

  const handleReset = useCallback(() => {
    handleRemoveStatus();

    setName('');
    setPhone('');
  }, [handleRemoveStatus, setName, setPhone]);

  return (
    <FiltersResult totalResults={totalResults} onReset={handleReset} sx={sx}>
      <FiltersBlock label="Статус:" isShow={filters.state.status !== 'all'}>
        <Chip
          {...chipProps}
          label={filters.state.status === 'active' ? 'В закладі' : ''}
          onDelete={handleRemoveStatus}
        />
      </FiltersBlock>

      <FiltersBlock label="Пошук:" isShow={!!name}>
        <Chip {...chipProps} label={name} onDelete={handleRemoveName} />
      </FiltersBlock>

      <FiltersBlock label="Пошук:" isShow={!!phone}>
        <Chip {...chipProps} label={phone} onDelete={handleRemovePhoneNumber} />
      </FiltersBlock>
    </FiltersResult>
  );
}
