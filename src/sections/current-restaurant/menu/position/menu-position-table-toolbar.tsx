import type { SelectChangeEvent } from '@mui/material';
import type { UseSetStateReturn } from 'src/hooks/use-set-state';
import type { IMenuCategoryItem } from 'src/types/menu-category';
import type { IMenuPositionTableFilters } from 'src/types/menu-position';

import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { Select, Checkbox, MenuItem, InputLabel, FormControl, OutlinedInput } from '@mui/material';

import { useDebounce } from 'src/hooks/use-debounce';

import { delayTime } from 'src/constants';

import { Iconify } from 'src/components/iconify';

import { MenuPositionTableFiltersResult } from './menu-position-table-filters-result';

// ----------------------------------------------------------------------

type Props = {
  onResetPage: () => void;
  filters: UseSetStateReturn<IMenuPositionTableFilters>;
  options: {
    category: IMenuCategoryItem[];
  };
  totalResults: number;
  categories: IMenuCategoryItem[];
};

export function MenuPositionTableToolbar({
  filters,
  onResetPage,
  options,
  totalResults,
  categories,
}: Props) {
  const [name, setName] = useState(filters.state.name);
  const debouncedName = useDebounce(name, delayTime);

  const canReset =
    !!name.trim() || filters.state.category.length > 0 || filters.state.status !== 'all';

  const handleFilterName = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onResetPage();
      setName(event.target.value);
    },
    [onResetPage]
  );

  const handleFilterStatus = useCallback(
    (event: SelectChangeEvent<string[]>) => {
      const newValue =
        typeof event.target.value === 'string' ? event.target.value.split(',') : event.target.value;

      onResetPage();
      filters.setState({ category: newValue });
    },
    [filters, onResetPage]
  );

  useEffect(() => {
    if (debouncedName !== filters.state.name) {
      filters.setState({ name: debouncedName });
    }
  }, [debouncedName, filters]);

  return (
    <>
      <Stack
        spacing={2}
        alignItems={{ xs: 'flex-end', md: 'center' }}
        direction={{ xs: 'column', md: 'row' }}
        sx={{ p: 2.5, pr: { xs: 2.5, md: 1 } }}
      >
        <FormControl sx={{ flexShrink: 1, width: 1 }}>
          <InputLabel htmlFor="user-filter-role-select-label">Категорія</InputLabel>
          <Select
            multiple
            value={filters.state.category}
            onChange={handleFilterStatus}
            input={<OutlinedInput label="Категорія" />}
            renderValue={(selected) =>
              selected
                .map(
                  (value) =>
                    options.category.find((option) => option.id === value)?.translations.ua.name
                )
                .join(', ')
            }
            inputProps={{ id: 'user-filter-role-select-label' }}
            MenuProps={{ PaperProps: { sx: { maxHeight: 240 } } }}
          >
            {options.category.map((option) => (
              <MenuItem key={option.id} value={option.id}>
                <Checkbox
                  disableRipple
                  size="small"
                  checked={filters.state.category.includes(option.id)}
                />
                {option?.translations?.ua?.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Stack direction="row" alignItems="center" spacing={2} flexGrow={1} sx={{ width: 1 }}>
          <TextField
            fullWidth
            value={name}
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

      {canReset && (
        <MenuPositionTableFiltersResult
          name={name}
          setName={setName}
          categories={categories}
          filters={filters}
          totalResults={totalResults}
          onResetPage={onResetPage}
          sx={{ p: 2.5, pt: 0 }}
        />
      )}
    </>
  );
}
