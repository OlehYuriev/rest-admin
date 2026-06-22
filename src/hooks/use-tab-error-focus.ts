import type { FieldErrors, FieldValues } from 'react-hook-form';

import { useEffect } from 'react';

type TabErrors = Record<string, string[]>;

interface UseTabErrorFocusProps<T extends FieldValues> {
  errors: FieldErrors<T>;
  tabErrors: TabErrors;
  setTabValue: (tab: string) => void;
}

const useTabErrorFocus = <T extends FieldValues>({
  errors,
  tabErrors,
  setTabValue,
}: UseTabErrorFocusProps<T>) => {
  useEffect(() => {
    if (errors) {
      (Object.keys(tabErrors) as Array<keyof typeof tabErrors>).some((tab) => {
        const tabFields = tabErrors[tab];
        const hasError = tabFields.some((field) => errors[field as keyof typeof errors]);

        if (hasError) {
          setTabValue(tab);
          return true;
        }
        return false;
      });
    }
  }, [errors, tabErrors, setTabValue]);
};

export default useTabErrorFocus;
