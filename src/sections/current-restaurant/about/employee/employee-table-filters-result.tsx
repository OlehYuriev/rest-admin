import type { Dispatch, SetStateAction } from 'react';
import type { Theme, SxProps } from '@mui/material/styles';

import { useCallback } from 'react';

import Chip from '@mui/material/Chip';

import { chipProps, FiltersBlock, FiltersResult } from 'src/components/filters-result';

// ----------------------------------------------------------------------

type Props = {
  totalResults: number;
  sx?: SxProps<Theme>;
  onResetPage: () => void;
  setName: Dispatch<SetStateAction<string>>;
  setPosition: Dispatch<SetStateAction<string>>;
  name: string;
  position: string;
};

export function EmployeeTableFiltersResult({
  position,
  name,
  onResetPage,
  totalResults,
  setPosition,
  sx,
  setName,
}: Props) {
  const handleRemoveKeyword = useCallback(() => {
    onResetPage();
    setName('');
  }, [onResetPage, setName]);

  const handleRemovePosition = useCallback(() => {
    onResetPage();
    setPosition('');
  }, [onResetPage, setPosition]);

  const handleReset = useCallback(() => {
    onResetPage();
    setPosition('');
    setName('');
  }, [onResetPage, setName, setPosition]);

  return (
    <FiltersResult totalResults={totalResults} onReset={handleReset} sx={sx}>
      <FiltersBlock label="Пошук по посаді:" isShow={!!position}>
        <Chip {...chipProps} label={position} onDelete={handleRemovePosition} />
      </FiltersBlock>

      <FiltersBlock label="Пошук по імені:" isShow={!!name}>
        <Chip {...chipProps} label={name} onDelete={handleRemoveKeyword} />
      </FiltersBlock>
    </FiltersResult>
  );
}
