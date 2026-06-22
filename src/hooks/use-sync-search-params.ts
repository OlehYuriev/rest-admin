import type { SetURLSearchParams, URLSearchParamsInit } from 'react-router-dom';

import { useEffect } from 'react';

import { useDebounce } from 'src/hooks/use-debounce';

import { delayTime } from 'src/constants';

export function useSyncSearchParams(
  params: URLSearchParamsInit | ((prev: URLSearchParams) => URLSearchParamsInit) | undefined,
  setSearchParams: SetURLSearchParams
) {
  const debouncedParams = useDebounce(params, delayTime);

  useEffect(() => {
    setSearchParams(debouncedParams, { replace: true });
  }, [debouncedParams, setSearchParams]);
}
