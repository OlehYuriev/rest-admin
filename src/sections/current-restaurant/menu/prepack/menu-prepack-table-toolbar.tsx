import type { UseSetStateReturn } from 'src/hooks/use-set-state';
import type { IMenuPrepckTableFilters } from 'src/types/prepack';

import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

import { useDebounce } from 'src/hooks/use-debounce';

import { delayTime } from 'src/constants';

import { Iconify } from 'src/components/iconify';

import { MenuPrepackTableFiltersResult } from './menu-prepack-table-filters-result';

// ----------------------------------------------------------------------

type Props = {
  onResetPage: () => void;
  filters: UseSetStateReturn<IMenuPrepckTableFilters>;
  totalResults: number;
};

export function MenuPrepackTableToolbar({ filters, onResetPage, totalResults }: Props) {
  const [name, setName] = useState(filters.state.name);
  const debouncedName = useDebounce(name, delayTime);

  const canReset = !!name.trim();

  const handleFilterName = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onResetPage();
      setName(event.target.value);
    },
    [onResetPage]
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
            placeholder="Пошук за назвою..."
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
        <MenuPrepackTableFiltersResult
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
