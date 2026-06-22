import type { IVisitorsTableFilters } from 'src/types/visitors';
import type { UseSetStateReturn } from 'src/hooks/use-set-state';

import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

import { useDebounce } from 'src/hooks/use-debounce';

import { delayTime } from 'src/constants';

import { Iconify } from 'src/components/iconify';

import { VisitorsTableFiltersResult } from './visitors-table-filters-result';

// ----------------------------------------------------------------------

type Props = {
  totalResults: number;
  onResetPage: () => void;
  filters: UseSetStateReturn<IVisitorsTableFilters>;
};

export function VisitorsTableToolbar({ filters, onResetPage, totalResults }: Props) {
  const [name, setName] = useState(filters.state.name);
  const [phone, setPhone] = useState(filters.state.phone);

  const debouncedName = useDebounce(name, delayTime);
  const debouncedPosition = useDebounce(phone, delayTime);
  const canReset = !!name.trim() || !!phone.trim() || filters.state.status !== 'all';

  const handleFilterName = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onResetPage();
      setName(event.target.value);
    },
    [onResetPage]
  );

  const handleFilterPhoneNumber = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onResetPage();
      setPhone(event.target.value);
    },
    [onResetPage]
  );
  useEffect(() => {
    if (debouncedName !== filters.state.name) {
      filters.setState({ name: debouncedName });
    }
  }, [debouncedName, filters]);

  useEffect(() => {
    if (debouncedPosition !== filters.state.phone) {
      filters.setState({ phone: debouncedPosition });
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
            value={phone}
            onChange={handleFilterPhoneNumber}
            placeholder="Пошук по номеру"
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
        <VisitorsTableFiltersResult
          name={name}
          phone={phone}
          setName={setName}
          setPhone={setPhone}
          filters={filters}
          totalResults={totalResults}
          onResetPage={onResetPage}
          sx={{ p: 2.5, pt: 0 }}
        />
      )}
    </>
  );
}
