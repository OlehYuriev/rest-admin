import type { Dispatch, SetStateAction } from 'react';

import { Box, Tab, Tabs } from '@mui/material';

import {
  TRANSLATION_LANGUAGES,
  type ITranslationsLanguages,
} from 'src/constants/translations-languages';

import { FlagIcon } from '../iconify';

type TProp = {
  name: ITranslationsLanguages;
  setName:
    | ((language: ITranslationsLanguages) => void)
    | Dispatch<SetStateAction<ITranslationsLanguages>>;
};

export function LanguagesTabs({ name, setName }: TProp) {
  const handleNameTab = (_: React.SyntheticEvent, newValue: string) => {
    setName(TRANSLATION_LANGUAGES.find((r) => r.language === newValue) || TRANSLATION_LANGUAGES[0]);
  };
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', flexWrap: 'wrap' }}>
      <Tabs
        value={name.language}
        onChange={handleNameTab}
        sx={{
          px: 2.5,
          ' & .MuiTabs-flexContainer': {
            gap: 1,
          },
          '& .MuiTabs-indicator': {
            display: 'none',
          },
        }}
      >
        {TRANSLATION_LANGUAGES.map((tab) => (
          <Tab
            key={tab.id}
            value={tab.language}
            label={
              <Box display="flex" alignItems="center" sx={{ columnGap: 1 }}>
                <FlagIcon code={tab.countryCode} />
                {tab.language}
              </Box>
            }
            sx={{
              px: 1,
              minHeight: 36,
              boxShadow: (theme) =>
                name.language === tab.language ? theme.customShadows.z1 : 'transparent',
              borderRadius: '8px',
              '&:hover': {
                boxShadow: (theme) => theme.customShadows.z1,
              },
            }}
          />
        ))}
      </Tabs>
    </Box>
  );
}
