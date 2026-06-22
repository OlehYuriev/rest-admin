import { useState, useEffect } from 'react';

import { TRANSLATION_LANGUAGES } from 'src/constants/translations-languages';

type NestedErrors = Record<string, any> | undefined;

export function useLanguageTabs(errors: NestedErrors, errorPath: string = 'translations') {
  const [language, setLanguage] = useState(TRANSLATION_LANGUAGES[0]);

  useEffect(() => {
    if (!errors) {
      return;
    }

    const getErrorByPath = (errorObj: NestedErrors, path: string): NestedErrors =>
      path
        .split('.')
        .reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), errorObj);

    const fieldErrors = getErrorByPath(errors, errorPath);

    if (fieldErrors) {
      const languageError = Object.keys(fieldErrors)[0];

      const currentTab = TRANSLATION_LANGUAGES.find((tab) => tab.code === languageError);

      if (currentTab) {
        setLanguage(currentTab);
      }
    }
  }, [errors, errorPath]);

  return { language, setLanguage };
}
