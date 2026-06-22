import type { IEmployeeTableFilters } from 'src/types/employee';
import type { UseSetStateReturn } from 'src/hooks/use-set-state';

import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

import { useDebounce } from 'src/hooks/use-debounce';

import { delayTime } from 'src/constants';

import { Iconify } from 'src/components/iconify';

import { EmployeeTableFiltersResult } from './employee-table-filters-result';

// ----------------------------------------------------------------------

type Props = {
  onResetPage: () => void;
  filters: UseSetStateReturn<IEmployeeTableFilters>;
  totalResults: number;
};

export function EmployeeTableToolbar({ filters, onResetPage, totalResults }: Props) {
  const [name, setName] = useState(filters.state.name);
  const [position, setPosition] = useState(filters.state.position);

  const debouncedName = useDebounce(name, delayTime);
  const debouncedPosition = useDebounce(position, delayTime);
  const canReset = !!name.trim() || !!position.trim();

  const handleFilterName = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onResetPage();
      setName(event.target.value);
    },
    [onResetPage]
  );

  const handleFilterPosition = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onResetPage();
      setPosition(event.target.value);
    },
    [onResetPage]
  );

  useEffect(() => {
    if (debouncedName !== filters.state.name) {
      filters.setState({ name: debouncedName });
    }
  }, [debouncedName, filters]);

  useEffect(() => {
    if (debouncedPosition !== filters.state.position) {
      filters.setState({ position: debouncedPosition });
    }
  }, [debouncedPosition, filters]);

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
            placeholder="Пошук по імені"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                </InputAdornment>
              ),
            }}
          />
        </Stack>
        <Stack direction="row" alignItems="center" spacing={2} flexGrow={1} sx={{ width: 1 }}>
          <TextField
            fullWidth
            value={position}
            onChange={handleFilterPosition}
            placeholder="Пошук по посаді"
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
        <EmployeeTableFiltersResult
          name={name}
          position={position}
          setName={setName}
          setPosition={setPosition}
          totalResults={totalResults}
          onResetPage={onResetPage}
          sx={{ p: 2.5, pt: 0 }}
        />
      )}
    </>
  );
}
