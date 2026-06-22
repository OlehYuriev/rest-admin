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
  name: string;
  setName: Dispatch<SetStateAction<string>>;
};

export function MenuPrepackTableFiltersResult({
  onResetPage,
  totalResults,
  sx,
  name,
  setName,
}: Props) {
  const handleRemoveKeyword = useCallback(() => {
    onResetPage();
    setName('');
  }, [onResetPage, setName]);

  const handleReset = useCallback(() => {
    onResetPage();

    setName('');
  }, [onResetPage, setName]);

  return (
    <FiltersResult totalResults={totalResults} onReset={handleReset} sx={sx}>
      <FiltersBlock label="Пошук:" isShow={!!name}>
        <Chip {...chipProps} label={name} onDelete={handleRemoveKeyword} />
      </FiltersBlock>
    </FiltersResult>
  );
}
