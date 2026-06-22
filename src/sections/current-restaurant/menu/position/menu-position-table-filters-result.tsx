import type { Dispatch, SetStateAction } from 'react';
import type { Theme, SxProps } from '@mui/material/styles';
import type { UseSetStateReturn } from 'src/hooks/use-set-state';
import type { IMenuCategoryItem } from 'src/types/menu-category';
import type { IMenuPositionTableFilters } from 'src/types/menu-position';

import { useCallback } from 'react';

import Chip from '@mui/material/Chip';

import { getCategoryName } from 'src/utils/helper';

import { chipProps, FiltersBlock, FiltersResult } from 'src/components/filters-result';

// ----------------------------------------------------------------------

type Props = {
  totalResults: number;
  sx?: SxProps<Theme>;
  onResetPage: () => void;
  filters: UseSetStateReturn<IMenuPositionTableFilters>;
  categories: IMenuCategoryItem[];
  name: string;
  setName: Dispatch<SetStateAction<string>>;
};

export function MenuPositionTableFiltersResult({
  filters,
  onResetPage,
  totalResults,
  sx,
  categories,
  name,
  setName,
}: Props) {
  const handleRemoveKeyword = useCallback(() => {
    onResetPage();
    setName('');
  }, [onResetPage, setName]);

  const handleRemoveStatus = useCallback(() => {
    onResetPage();
    filters.setState({ status: 'all' });
  }, [filters, onResetPage]);

  const handleRemoveCategory = useCallback(
    (inputValue: string) => {
      const newValue = filters.state.category.filter((item) => item !== inputValue);

      onResetPage();
      filters.setState({ category: newValue });
    },
    [filters, onResetPage]
  );
  const handleReset = useCallback(() => {
    onResetPage();
    filters.setState({ status: 'all' });
    filters.setState({ category: [] });
    setName('');
  }, [filters, onResetPage, setName]);

  return (
    <FiltersResult totalResults={totalResults} onReset={handleReset} sx={sx}>
      <FiltersBlock label="Статус:" isShow={filters.state.status !== 'all'}>
        <Chip
          {...chipProps}
          label={filters.state.status === '0' ? 'Опубліковано' : 'Сховано'}
          onDelete={handleRemoveStatus}
          sx={{ textTransform: 'capitalize' }}
        />
      </FiltersBlock>
      <FiltersBlock label="Категорії:" isShow={!!filters.state.category.length}>
        {filters.state.category.map((item) => (
          <Chip
            {...chipProps}
            key={item}
            label={getCategoryName(categories, item)}
            onDelete={() => handleRemoveCategory(item)}
          />
        ))}
      </FiltersBlock>

      <FiltersBlock label="Пошук:" isShow={!!name}>
        <Chip {...chipProps} label={name} onDelete={handleRemoveKeyword} />
      </FiltersBlock>
    </FiltersResult>
  );
}
