import type { Dispatch, SetStateAction } from 'react';
import type { Theme, SxProps } from '@mui/material/styles';
import type { UseSetStateReturn } from 'src/hooks/use-set-state';
import type { IMenuCategoryTableFilters } from 'src/types/menu-category';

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
  filters: UseSetStateReturn<IMenuCategoryTableFilters>;
};

export function MenuCategoryTableFiltersResult({
  filters,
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

  const handleRemoveStatus = useCallback(
    (inputValue: string) => {
      const newValue = filters.state.status.filter((item) => item !== inputValue);

      onResetPage();
      filters.setState({ status: newValue });
    },
    [filters, onResetPage]
  );
  const handleReset = useCallback(() => {
    onResetPage();
    filters.setState({ status: [] });
    setName('');
  }, [filters, onResetPage, setName]);

  return (
    <FiltersResult totalResults={totalResults} onReset={handleReset} sx={sx}>
      <FiltersBlock label="Статус:" isShow={!!filters.state.status.length}>
        {filters.state.status.map((item) => (
          <Chip
            {...chipProps}
            key={item}
            label={item === 'open' ? 'Опубліковано' : 'Сховано'}
            onDelete={() => handleRemoveStatus(item)}
          />
        ))}
      </FiltersBlock>

      <FiltersBlock label="Пошук:" isShow={!!name}>
        <Chip {...chipProps} label={name} onDelete={handleRemoveKeyword} />
      </FiltersBlock>
    </FiltersResult>
  );
}
