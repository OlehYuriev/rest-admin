import type { SelectChangeEvent } from '@mui/material';
import type { UseSetStateReturn } from 'src/hooks/use-set-state';
import type { IMenuCategoryTableFilters } from 'src/types/menu-category';

import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { Select, Checkbox, MenuItem, InputLabel, FormControl, OutlinedInput } from '@mui/material';

import { useDebounce } from 'src/hooks/use-debounce';

import { delayTime } from 'src/constants';

import { Iconify } from 'src/components/iconify';

import { MenuCategoryTableFiltersResult } from './menu-category-table-filters-result';

// ----------------------------------------------------------------------
type OptionProps = {
  value: string;
  label: string;
};
type Props = {
  onResetPage: () => void;
  filters: UseSetStateReturn<IMenuCategoryTableFilters>;
  options: {
    status: OptionProps[];
  };
  totalResults: number;
};

export function MenuCategoryTableToolbar({ filters, onResetPage, options, totalResults }: Props) {
  const [name, setName] = useState(filters.state.name);
  const debouncedName = useDebounce(name, delayTime);
  const canReset = !!name.trim() || filters.state.status.length > 0;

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
      filters.setState({ status: newValue });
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

        <FormControl sx={{ flexShrink: 0, width: { xs: 1, md: 270 } }}>
          <InputLabel htmlFor="user-filter-role-select-label">Статус</InputLabel>
          <Select
            multiple
            value={filters.state.status}
            onChange={handleFilterStatus}
            input={<OutlinedInput label="Статус" />}
            renderValue={(selected) =>
              selected
                .map((value) => {
                  const statusOption = options.status.find((option) => option.value === value);
                  return statusOption ? statusOption.label : value;
                })
                .join(', ')
            }
            MenuProps={{ PaperProps: { style: { maxHeight: 200 } } }}
          >
            {options.status.map((statusOption) => (
              <MenuItem key={statusOption.value} value={statusOption.value}>
                <Checkbox checked={filters.state.status.indexOf(statusOption.value) > -1} />
                {statusOption.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      {canReset && (
        <MenuCategoryTableFiltersResult
          filters={filters}
          name={name}
          setName={setName}
          totalResults={totalResults}
          onResetPage={onResetPage}
          sx={{ p: 2.5, pt: 0 }}
        />
      )}
    </>
  );
}
